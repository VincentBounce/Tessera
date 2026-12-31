// TESSERA — server/worker.js
//
// A Cloudflare Worker: accounts by passkey alone (WebAuthn, no e-mail, no password) and each account's Gallery, kept in
// one KV namespace (GALLERIES) and merged with each browser's.
//
// A Gallery is its cards by their key (the app's thumbnailKey: one card a setup) and its tombstones: the keys deleted, each
// with its time. A card is only ever added or deleted, never changed: a merge is every card either side knows, but those a
// tombstone deleted after the card was saved; a tombstone kept so a deletion reaches the other browsers.
//
// KV: user:<id> its name and passkeys; cred:<credential id> its user; gallery:<user id> its cards and tombstones;
// session:<token> its user (30 days); used:<challenge> a ceremony done (5 minutes); flowKey the key that signs the ceremonies.
//
// Its writes are few a day (KV's free plan: 1,000): none before a passkey is verified, none for a sync that changes nothing.
//
// Routes, all POST with JSON: /register/options, /register/verify, /login/options, /login/verify (a session's token),
// then with `Authorization: Bearer <token>`: /sync (the browser's Gallery in, the merged one out), /logout, /delete.

import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
} from '@simplewebauthn/server';
import { isoBase64URL } from '@simplewebauthn/server/helpers';

// the pages allowed, each with its passkeys' domain (a passkey made on one works there only): the site, and the app served on
// any port of this computer (8321, an old version's 8322: one domain, localhost, its passkeys the same)
const rpIdOf = (origin) =>
  origin === 'https://vincentbounce.github.io'
    ? 'vincentbounce.github.io'
    : /^http:\/\/localhost:\d+$/.test(origin ?? '')
      ? 'localhost'
      : undefined;
const SESSION_SECONDS = 30 * 24 * 3600,
  FLOW_SECONDS = 300,
  BODY_MOST = 1e6; // (a request's characters: a Gallery of some 2,000 cards)

// a Telegram message to the app's owner, an account made on the site (nothing of it told: neither its name nor its id); a
// failure here never fails the sign-up. Its bot's token and its chat: two secrets (wrangler secret put)
const tellOwner = ({ TELEGRAM_TOKEN, TELEGRAM_CHAT }) =>
  fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT, text: 'Nouveau compte Tessera' }),
  }).catch(() => {});

const randomId = () => isoBase64URL.fromBuffer(crypto.getRandomValues(new Uint8Array(24)));

// a ceremony's challenge between its options and its verify: held by the page, signed, not kept here (anyone may ask for
// options: a write each would spend the day's); the key made once, at the first ceremony ever
const flowKey = async (kv) => {
  let key = await kv.get('flowKey');
  if (!key) await kv.put('flowKey', (key = randomId()));
  return crypto.subtle.importKey('raw', isoBase64URL.toBuffer(key), { name: 'HMAC', hash: 'SHA-256' }, false, [
    'sign',
    'verify',
  ]);
};
const bytesOf = (text) => new TextEncoder().encode(text);

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin'),
      rpID = rpIdOf(origin);
    const cors = rpID
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Allow-Methods': 'POST',
          Vary: 'Origin',
        }
      : {};
    const reply = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors } });
    if (request.method === 'OPTIONS') return new Response(null, { status: rpID ? 204 : 403, headers: cors });
    if (!rpID) return reply({ error: 'Not an allowed page.' }, 403);
    if (request.method !== 'POST') return reply({ error: 'POST only.' }, 405);
    const kv = env.GALLERIES,
      route = new URL(request.url).pathname;
    const sent = await request.text();
    if (sent.length > BODY_MOST) return reply({ error: 'Too much at once.' }, 413);
    let body;
    try {
      body = JSON.parse(sent) ?? {};
    } catch {
      body = {};
    }
    const startFlow = async (challenge, extra = {}) => {
      const said = isoBase64URL.fromBuffer(
        bytesOf(JSON.stringify({ challenge, rpID, until: Date.now() + 1000 * FLOW_SECONDS, ...extra })),
      );
      return `${said}.${isoBase64URL.fromBuffer(new Uint8Array(await crypto.subtle.sign('HMAC', await flowKey(kv), bytesOf(said))))}`;
    };
    // (null: not signed here, too old, another page's, or done already)
    const readFlow = async (flow) => {
      const [said, signature] = String(flow ?? '').split('.');
      if (!signature) return null;
      const signed = await crypto.subtle.verify(
        'HMAC',
        await flowKey(kv),
        isoBase64URL.toBuffer(signature),
        bytesOf(said),
      );
      if (!signed) return null;
      const f = JSON.parse(new TextDecoder().decode(isoBase64URL.toBuffer(said)));
      return f.rpID === rpID && f.until > Date.now() && !(await kv.get(`used:${f.challenge}`)) ? f : null;
    };
    const endFlow = ({ challenge }) => kv.put(`used:${challenge}`, '1', { expirationTtl: FLOW_SECONDS });
    const openSession = async (user) => {
      const token = randomId();
      await kv.put(`session:${token}`, user.id, { expirationTtl: SESSION_SECONDS });
      return reply({ token, name: user.name });
    };
    try {
      if (route === '/register/options') {
        const name =
          String(body.name ?? '')
            .trim()
            .slice(0, 64) || 'Tessera';
        const userID = crypto.getRandomValues(new Uint8Array(16));
        const options = await generateRegistrationOptions({
          rpName: 'Tessera',
          rpID,
          userName: name,
          userID,
          attestationType: 'none',
          authenticatorSelection: { residentKey: 'required', userVerification: 'preferred' },
        });
        const flow = await startFlow(options.challenge, { name, userId: isoBase64URL.fromBuffer(userID) });
        return reply({ options, flow });
      }
      if (route === '/register/verify') {
        const f = await readFlow(body.flow);
        if (!f?.userId) return reply({ error: 'This sign-up expired: try again.' }, 400);
        const { verified, registrationInfo } = await verifyRegistrationResponse({
          response: body.response,
          expectedChallenge: f.challenge,
          expectedOrigin: origin,
          expectedRPID: rpID,
        });
        if (!verified) return reply({ error: 'The passkey was not verified.' }, 400);
        const { credential } = registrationInfo,
          user = {
            id: f.userId,
            name: f.name,
            credentials: [
              {
                id: credential.id,
                publicKey: isoBase64URL.fromBuffer(credential.publicKey),
                counter: credential.counter,
                transports: credential.transports ?? [],
              },
            ],
          };
        await endFlow(f);
        await kv.put(`user:${user.id}`, JSON.stringify(user));
        await kv.put(`cred:${credential.id}`, user.id);
        if (rpID !== 'localhost') ctx.waitUntil(tellOwner(env)); // (an account of this computer's: none)
        return openSession(user);
      }
      if (route === '/login/options') {
        const options = await generateAuthenticationOptions({ rpID, userVerification: 'preferred' }); // (no list: the browser offers the passkeys it holds for this domain)
        return reply({ options, flow: await startFlow(options.challenge) });
      }
      if (route === '/login/verify') {
        const f = await readFlow(body.flow),
          userId = body.response?.id && (await kv.get(`cred:${body.response.id}`)),
          user = userId && (await kv.get(`user:${userId}`, 'json')),
          stored = user?.credentials.find((c) => c.id === body.response.id);
        if (!f || !stored) return reply({ error: 'No account for this passkey.' }, 400);
        const { verified, authenticationInfo } = await verifyAuthenticationResponse({
          response: body.response,
          expectedChallenge: f.challenge,
          expectedOrigin: origin,
          expectedRPID: rpID,
          credential: { ...stored, publicKey: isoBase64URL.toBuffer(stored.publicKey) },
        });
        if (!verified) return reply({ error: 'The passkey was not verified.' }, 400);
        await endFlow(f);
        if (authenticationInfo.newCounter !== stored.counter) {
          stored.counter = authenticationInfo.newCounter;
          await kv.put(`user:${user.id}`, JSON.stringify(user));
        } // (a synced passkey's stays 0)
        return openSession(user);
      }
      // the routes of a session
      const token = (request.headers.get('Authorization') ?? '').replace(/^Bearer /, ''),
        userId = token && (await kv.get(`session:${token}`));
      if (!userId || !(await kv.get(`user:${userId}`))) return reply({ error: 'Signed out: sign in again.' }, 401); // (a session left of an account deleted: none)
      if (route === '/sync') {
        const kept = await kv.get(`gallery:${userId}`),
          mine = kept ? JSON.parse(kept) : { cards: {}, gone: {} },
          merged = mergeGalleries(mine, { cards: body.cards ?? {}, gone: body.gone ?? {} }),
          written = JSON.stringify(merged);
        if (written !== kept) await kv.put(`gallery:${userId}`, written);
        return reply(merged);
      }
      if (route === '/logout') {
        await kv.delete(`session:${token}`);
        return reply({});
      }
      if (route === '/delete') {
        const user = await kv.get(`user:${userId}`, 'json');
        for (const c of user?.credentials ?? []) await kv.delete(`cred:${c.id}`);
        await kv.delete(`user:${userId}`);
        await kv.delete(`gallery:${userId}`);
        await kv.delete(`session:${token}`); // (its other sessions: refused once their user is gone, then expired)
        return reply({});
      }
      return reply({ error: 'No such route.' }, 404);
    } catch (e) {
      return reply({ error: e.message }, 400);
    }
  },
};

// Two Galleries as one: every card either knows, but those a tombstone deleted after it was saved; each tombstone the
// later of the two (a card saved again after it: no tombstone left)
function mergeGalleries(a, b) {
  const gone = { ...a.gone };
  for (const [key, at] of Object.entries(b.gone)) if (!(gone[key] >= at)) gone[key] = at;
  const cards = {};
  for (const [key, card] of [...Object.entries(a.cards), ...Object.entries(b.cards)]) {
    if (gone[key] && gone[key] >= (card.saved ?? '')) continue;
    if (!cards[key] || (card.saved ?? '') > (cards[key].saved ?? '')) cards[key] = card;
  }
  for (const key of Object.keys(cards)) delete gone[key];
  return { cards, gone };
}
