// Keeps the whole game on the phone, so it opens with no internet, and always as one whole build.
// tools/build-web.mjs fills in the names in capitals.
const PREFIX = 'food-game-';
const VERSION = "933cf984f87b";
const GAME = "/_expo/static/js/web/index-3881a841a390be19da5c53cc805f70fe.js";
const FILES = [
  "./_expo/static/js/web/index-3881a841a390be19da5c53cc805f70fe.js",
  "./assets/assets/flags/au-grey.a0dca9798512d1075e6bd1fe85d0e296.png",
  "./assets/assets/flags/au-round.7140d5081b5a4921dd4cf6bd77dddc12.png",
  "./assets/assets/flags/au.da0b0d9023b0f9e7e882a7e9b434b572.png",
  "./assets/assets/flags/br-grey.3cad87800dcab5ef68fb78ed61b22b0e.png",
  "./assets/assets/flags/br-round.cf72a40ddfc97fd70ada95e068ebe57d.png",
  "./assets/assets/flags/br.73bc5e5cd047b6d132999187f733fc85.png",
  "./assets/assets/flags/ca-grey.a89b1b0f1badf437168c175b499c25b7.png",
  "./assets/assets/flags/ca-round.f5c609776358e4c1249c53ed536763eb.png",
  "./assets/assets/flags/ca.c3f0ef47769b928e9001fb5c2e484b31.png",
  "./assets/assets/flags/cn-grey.2d86e8fa0accef4a196afd433f524535.png",
  "./assets/assets/flags/cn-round.544bfb1be99bdd8f51c036b187ac6f5b.png",
  "./assets/assets/flags/cn.dd4a20dce6a3a02fcac7090109349337.png",
  "./assets/assets/flags/de-grey.490380e3611d95038530def5783fee37.png",
  "./assets/assets/flags/de-round.2dbf80d0ca07168abe3b929b1cb43549.png",
  "./assets/assets/flags/de.5d8ca54d995741e386208311d4f2bfcf.png",
  "./assets/assets/flags/es-grey.1e13f123ff2464095502b6c3f1f251d0.png",
  "./assets/assets/flags/es-round.3825ad110a2f689d3a4720dae6977b40.png",
  "./assets/assets/flags/es.dde1883733b8807b85db5e38afb5fefa.png",
  "./assets/assets/flags/et-grey.0ce32089d731b7bae7d8679f75dc571a.png",
  "./assets/assets/flags/et-round.6e1110aca2a7e8dc6cd54f597e3d218c.png",
  "./assets/assets/flags/et.3ac952880677b6bf198d84a745d1b9d2.png",
  "./assets/assets/flags/fr-grey.4de47512cb097addad65427c0ad13cef.png",
  "./assets/assets/flags/fr-round.c70b6f068b63f07e8342f0e856321bc2.png",
  "./assets/assets/flags/fr.44f3573c91a043bc9d18e2b6fb606cba.png",
  "./assets/assets/flags/gb-eng-grey.6ad03c2d1ce0eaa0951d175182228956.png",
  "./assets/assets/flags/gb-eng-round.a148355c9bd2533fbe814b765e12d7e9.png",
  "./assets/assets/flags/gb-eng.14963ee9df981e98d4db2eb19729306f.png",
  "./assets/assets/flags/il-grey.7c9e5114e4b436cc48066e8dedc26352.png",
  "./assets/assets/flags/il-round.78dc4df03af9f44734a3846295bf1c2f.png",
  "./assets/assets/flags/il.8ba5fe38aef9d3cb39af53a0ff3dab96.png",
  "./assets/assets/flags/in-grey.c7e942453a06704f55f2b11b2987ee30.png",
  "./assets/assets/flags/in-round.477d8889022ae756b022ef1e8e11b197.png",
  "./assets/assets/flags/in.c8ad14cfaf050260f2e17428eee76d65.png",
  "./assets/assets/flags/it-grey.16874cffacc45a10bd069b5895ac2c78.png",
  "./assets/assets/flags/it-round.b7cf3c31233c7696981f92be0d5271df.png",
  "./assets/assets/flags/it.fda33590afbe4b94c5045e1c9b87e783.png",
  "./assets/assets/flags/jm-grey.0fff38ba5337356c5d395adad39844bd.png",
  "./assets/assets/flags/jm-round.e05246ab96ff061236ae4339ef62904a.png",
  "./assets/assets/flags/jm.0ce1164dfb43e7bee26d0e3e8d14b01e.png",
  "./assets/assets/flags/jp-grey.248fdafa4a24d4dfb0b745153ed2c1a9.png",
  "./assets/assets/flags/jp-round.153cfae223121228b6c46c21fbf427d8.png",
  "./assets/assets/flags/jp.72b24c6513e444988d1608fb9f154f9c.png",
  "./assets/assets/flags/ma-grey.7d527c1c7d3d11e347c8d5cc3f79cae2.png",
  "./assets/assets/flags/ma-round.7e6aafe474dd0f7a7f6d16bec4332a29.png",
  "./assets/assets/flags/ma.2a71813af4962fbdc6f2fc774e1cf17a.png",
  "./assets/assets/flags/mx-grey.8bc050f6f115e28fb10af75f862dabfc.png",
  "./assets/assets/flags/mx-round.5c1fc483aee7b1c54723ba910fc81d1f.png",
  "./assets/assets/flags/mx.33e88acea7bf7220803e552baa62c05d.png",
  "./assets/assets/flags/pe-grey.16874cffacc45a10bd069b5895ac2c78.png",
  "./assets/assets/flags/pe-round.aee4b5567d0489ec312cb76ad5112960.png",
  "./assets/assets/flags/pe.0574668069e5fc68479c7d256e687e33.png",
  "./assets/assets/flags/th-grey.f191a604994c39a595f8ecb32a29660e.png",
  "./assets/assets/flags/th-round.f144d3d503ece0b47731c8bdf7b52f53.png",
  "./assets/assets/flags/th.3a02b9e7d8dcf622e22b40b967d76f4b.png",
  "./assets/assets/flags/tr-grey.aabda852081521af87f9f52300189355.png",
  "./assets/assets/flags/tr-round.a99ade5fa30ce45457039fce31acbbbc.png",
  "./assets/assets/flags/tr.dbef65d37149c8c3a35670fe3574f296.png",
  "./assets/assets/flags/us-grey.39315b583e12f3c2cd79cd7fb2a7e283.png",
  "./assets/assets/flags/us-round.7f3a1abf4b9e25448190afa7921f53d4.png",
  "./assets/assets/flags/us.11cee2480672053fad1b505003a208e3.png",
  "./assets/assets/photos/au-lamingtons.b68169ea2d1a84a48df24e5b86f45891.jpg",
  "./assets/assets/photos/au-meat-pie.2cb7c35ba7666728f4c0f7a6138a9d7f.jpg",
  "./assets/assets/photos/br-feijoada.635b0e31f32ce53492ab76a1f7bc9564.jpg",
  "./assets/assets/photos/br-pao-de-queijo.cfc2fb9adad66f7b9df63ce5f1f79d86.jpg",
  "./assets/assets/photos/ca-bannock.dd4c981bc14b3223ed77a03ef24dca92.jpg",
  "./assets/assets/photos/ca-butter-tarts.f3d0e3ccb4755d08a3c12e4dcb5e4e57.jpg",
  "./assets/assets/photos/ca-poutine.2e5de4a4991698006353949ae6e0cffa.jpg",
  "./assets/assets/photos/cn-dumplings.fcab071074e56c7066a6eac44245a1e1.jpg",
  "./assets/assets/photos/cn-egg-fried-rice.7c50b102ed43b61240074bfba8582e76.jpg",
  "./assets/assets/photos/cn-mapo-tofu.39ffb721a9da023969e2d28fea665145.jpg",
  "./assets/assets/photos/de-kasespatzle.715ede731a48c5ebfa7e59fb2e4f69bc.jpg",
  "./assets/assets/photos/de-sauerbraten.59869338efe3a96f4cf71736faed17ed.jpg",
  "./assets/assets/photos/es-paella.b86f3768b1568773523ded758f05d558.jpg",
  "./assets/assets/photos/es-tortilla-espanola.29554ddb0abd510735857c39621e09c0.jpg",
  "./assets/assets/photos/et-doro-wat-with-injera.49b2efd0d2889be2fed77b85fd301f9c.jpg",
  "./assets/assets/photos/fr-beef-bourguignon.3e5c950b736093fdcf27755662e189d0.jpg",
  "./assets/assets/photos/fr-crepes.eaf31e23b574e53a81bd5406e974a2d7.jpg",
  "./assets/assets/photos/fr-ratatouille.430ab2b56732adec99d691c952bd7360.jpg",
  "./assets/assets/photos/gb-eng-fish-and-chips.f5a18f1d0f21c3acdb9c92a6a0258c57.jpg",
  "./assets/assets/photos/gb-eng-shepherds-pie.2c0dc87d126202fc7ce5000ef95f2de9.jpg",
  "./assets/assets/photos/il-israeli-salad.058d6dbaa2dcac33606c4e8155f77076.jpg",
  "./assets/assets/photos/il-sabich.ec609170b879d948b8069c4ea8ae0e22.jpg",
  "./assets/assets/photos/il-shakshuka.c209d8decd6e4028f0eab92dde55417b.jpg",
  "./assets/assets/photos/in-biryani.80d84b70b05adcf98fe8e502a113f6cd.jpg",
  "./assets/assets/photos/in-butter-chicken.8f13491da911aae8a3d3881f8a3204e7.jpg",
  "./assets/assets/photos/in-chana-masala.101feefe81f1eddc60a53dc3f882dc60.jpg",
  "./assets/assets/photos/it-lasagne.4a96da7d3c2bfb51df2e4ffb637aca43.jpg",
  "./assets/assets/photos/it-risotto-alla-milanese.51b1c849d2c45d0f69897a7363a08324.jpg",
  "./assets/assets/photos/it-spaghetti-with-tomato-sauce.6325847b5d31d0c7c7db12d176e40562.jpg",
  "./assets/assets/photos/jm-jerk-chicken.5d94c7a3f37987c3b1afa3e29fb91a94.jpg",
  "./assets/assets/photos/jp-katsu-curry.d6ac5b29493920ec7c81d612c86cf852.jpg",
  "./assets/assets/photos/jp-ramen.c14d033ceddfa5ec2f3eccaa8eae2386.jpg",
  "./assets/assets/photos/jp-sushi-rolls.787b37172ed1658d4817668161af2ec4.jpg",
  "./assets/assets/photos/ma-chicken-tagine.696ce66905b54feaf12e6b90b7675e30.jpg",
  "./assets/assets/photos/ma-couscous-with-seven-vegetables.bf893c2a4d9b65c450fa917b876233a0.jpg",
  "./assets/assets/photos/mx-enchiladas.0819b2dc1cbed518dce26359171fab25.jpg",
  "./assets/assets/photos/mx-mole-poblano.20dd17cce1dd31a1073ad713220a13fc.jpg",
  "./assets/assets/photos/mx-tacos.120dd7b842b922782419edf2ec36682b.jpg",
  "./assets/assets/photos/pe-aji-de-gallina.9c4f3f71f09917995936e5fcc89994e9.jpg",
  "./assets/assets/photos/pe-lomo-saltado.90d35ae88148a4619721f9b32bbe975a.jpg",
  "./assets/assets/photos/th-green-curry.ea630c8b0a4a9b685282d02e74112bb4.jpg",
  "./assets/assets/photos/th-pad-thai.038317e28599a3c5999059466040dc52.jpg",
  "./assets/assets/photos/th-tom-yum-soup.3daff20b4cc632b198fd72db537aa529.jpg",
  "./assets/assets/photos/tr-kofte.347cecf2266c1299aeaeacd55cc9e64a.jpg",
  "./assets/assets/photos/tr-manti.6bd869f361a8b4038dc89a7377ea8867.jpg",
  "./assets/assets/photos/us-gumbo.322997fb96bfb4a128d125b193809bf6.jpg",
  "./assets/assets/photos/us-hamburger.9424b55c993a6d4be63d8a865cdf5ceb.jpg",
  "./assets/assets/photos/us-mac-and-cheese.3a66362191a58fdf677c89aa0c920d29.jpg",
  "./assets/assets/sounds/counter-bell.b6cef9d650f12759809a8712e5ef8ddd.wav",
  "./assets/assets/sounds/ding.a48b5da48d2d51342212a5e3c3120bb6.wav",
  "./assets/assets/sounds/drum-roll.e0552de189f3216c98dc46d8f3e54fa6.wav",
  "./assets/assets/sounds/fanfare.26faef67f350e808cb091a467bf84fe9.wav",
  "./assets/assets/sounds/lid-thud.bccf4215222205b365eabf8299dea996.wav",
  "./assets/assets/sounds/oops.5fbd73304fe89e69ecbc4684b04209a9.wav",
  "./assets/assets/sounds/piano-chord.5e8343422fe2fd543f8a6ac6abea44f1.wav",
  "./assets/assets/sounds/plop.6a33dae0f37cda329e6cf72576487476.wav",
  "./assets/assets/sounds/tap.5c546cb6b6a682ea4791cb341290dba9.wav",
  "./assets/assets/sounds/uh-oh.b0f4f708d5a3f1908f4583d20c0fa637.wav",
  "./assets/node_modules/@expo-google-fonts/bodoni-moda/500Medium/BodoniModa_500Medium.4e909287a871b0ce4c3ba10cc87db20b.ttf",
  "./assets/node_modules/@expo-google-fonts/dynapuff/700Bold/DynaPuff_700Bold.cfaae8a849848b05ecbf14b22d88555a.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/400Regular/Jost_400Regular.3ccf189874e82464a4233d9dccd41c97.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/600SemiBold/Jost_600SemiBold.50dcc642bc107b54d474ab83800ac187.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/400Regular/NunitoSans_400Regular.9a446df4acd337a0803b98608aab1e66.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/700Bold/NunitoSans_700Bold.d16d2c478d30947f35321066f798de6c.ttf",
  "./favicon.ico",
  "./icon-192.png",
  "./manifest.json"
];
const PAGE = './index.html';
const CACHE = PREFIX + VERSION;

/** These have the fingerprint of their contents in their name, so an old one is never a wrong one. */
const NEVER_CHANGES = /[.-][0-9a-f]{32}\.\w+$/;

/** The page is saved last, so a copy that has its page has everything. */
const pageIn = (cacheName) => caches.match(PAGE, { cacheName });

/** This build's page, but only while its game file is there too: the phone can lose a single file. */
async function wholePage() {
  const [page, game] = await Promise.all([pageIn(CACHE), caches.match(GAME, { cacheName: CACHE, ignoreVary: true })]);
  return game && page;
}

// Should the phone's storage itself fail, the internet is asked, as if there were no worker at all.
const nothing = () => undefined;

/** Only this game's copies: other pages can share this web address. The one made first comes first. */
const ourCopies = async () => (await caches.keys()).filter((name) => name.startsWith(PREFIX));

/** After one that fails no other is started, but those on their way may still arrive. */
async function sixAtATime(files, work) {
  const waiting = [...files];
  const oneByOne = async () => {
    try {
      while (waiting.length) await work(waiting.shift());
    } catch (error) {
      waiting.length = 0;
      throw error;
    }
  };
  const ends = await Promise.allSettled(Array.from({ length: 6 }, oneByOne));
  const failed = ends.find(({ status }) => status === 'rejected');
  if (failed) throw failed.reason;
}

/** Puts a file into this build's copy from any copy that has it with its contents. Tells whether it is there now. */
async function take(cache, file) {
  for (const cacheName of [CACHE, ...(await ourCopies())]) {
    try {
      const saved = await caches.match(file, { cacheName, ignoreVary: true });
      if (!saved?.ok || !(await saved.clone().blob()).size) continue;
      if (cacheName !== CACHE) await cache.put(file, saved);
      return true;
    } catch {
      // It cannot be read, or there is no room for it yet. The internet has it too.
    }
  }
  return false;
}

/** Clears away what is left of other builds that were never saved to the end. */
async function clearHalves() {
  for (const name of await ourCopies()) {
    if (name !== CACHE && !(await pageIn(name))) await caches.delete(name);
  }
}

/** When this breaks off, what has arrived stays, without a page, and the next try goes on from there. */
async function saveAll() {
  if (await wholePage()) return;
  // The version in the address gets past any older page that is kept on the way here.
  const response = await fetch(`${PAGE}?v=${VERSION}`, { cache: 'reload' });
  const page = response.ok ? await response.text() : '';
  if (!page.includes(GAME)) throw new Error('This page does not belong to this build');

  const cache = await caches.open(CACHE);
  // A copy that is being repaired is no longer whole.
  await cache.delete(PAGE);
  const taken = new Set();
  await sixAtATime(FILES.filter((file) => NEVER_CHANGES.test(file)), async (file) => {
    if (await take(cache, file)) taken.add(file);
  });
  // Before the rest is loaded: they gave what they had, and now make room.
  await clearHalves();
  await sixAtATime(FILES.filter((file) => !taken.has(file)), async (file) => {
    const loaded = await fetch(file, { cache: 'reload' });
    if (!loaded.ok) throw new Error(`${file} did not arrive`);
    await cache.put(file, loaded);
  });
  await cache.put(PAGE, new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  if (!(await wholePage())) throw new Error('This copy was cleared away while it was being made');
}

/** One save at a time: two openings that repair a lost copy do it together. */
let saving;
const save = () => {
  saving ??= saveAll().finally(() => (saving = undefined));
  return saving;
};

/** Kept in each copy: its turn, one higher than all others each time its build is put in charge. No clock can upset it. */
const TURN = './turn';

/** Nothing for a copy of an older worker, which did not write it down, and for a note that is damaged or cannot be looked up. */
async function turnOf(cacheName) {
  const note = await caches.match(TURN, { cacheName }).catch(nothing);
  return Number(await note?.text().catch(nothing)) || undefined;
}

/** Keeps this build and the whole one before it, which a game that is open may still be playing from. */
async function tidy() {
  const names = await ourCopies();
  const turns = await Promise.all(names.map(turnOf));
  const older = names.slice(0, Math.max(0, names.indexOf(CACHE)));
  // Not always the last one made: an earlier build can be put in charge again.
  let before;
  let latest = 0;
  for (const [index, name] of older.entries()) {
    if (!(await pageIn(name))) continue;
    // Without a note a copy counts as later than those made before it.
    const turn = turns[index] ?? latest;
    if (turn >= latest) [before, latest] = [name, turn];
  }
  await Promise.all(older.filter((name) => name !== before).map((name) => caches.delete(name)));
  const note = new Response(String(Math.max(0, ...turns.filter(Boolean)) + 1));
  await caches.open(CACHE).then((cache) => cache.put(TURN, note)).catch(nothing);
}

async function savedFile(request) {
  const saved = await caches.match(request, { cacheName: CACHE, ignoreVary: true });
  // Half a copy may hold an old icon, as its build may have been replaced since.
  if (!NEVER_CHANGES.test(request.url)) return (await pageIn(CACHE)) && saved;
  if (saved) return saved;
  for (const cacheName of await ourCopies()) {
    const older = await caches.match(request, { cacheName, ignoreVary: true });
    if (older) return older;
  }
  return undefined;
}

async function openPage(event) {
  // Asked here and not only by the game, so that a build that crashes at the start can still be replaced.
  event.waitUntil(self.registration.update().catch(nothing));
  const saved = await wholePage().catch(nothing);
  if (saved) return saved;
  // The phone may have thrown the copy away to make room.
  event.waitUntil(save().catch(nothing));
  return fetch(event.request);
}

/** The name of this address inside the game's own, as in FILES. Other websites have none. */
function nameOf(url) {
  const { scope } = self.registration;
  return url.startsWith(scope) ? './' + url.slice(scope.length) : undefined;
}

const isPage = (name) => /^\.\/(index\.html)?([?#]|$)/.test(name);

/** Also the files of the version before, which a game that is still open asks for. */
const isFile = (name) => FILES.includes(name) || (/^\.\/(_expo|assets)\//.test(name) && NEVER_CHANGES.test(name));

const getFile = async (request) => (await savedFile(request).catch(nothing)) ?? fetch(request);

// A save that fails leaves the copy that was there before in charge. The browser tries again at the next visit.
self.addEventListener('install', (event) => event.waitUntil(save().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) => event.waitUntil(tidy().then(() => self.clients.claim())));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const name = nameOf(request.url);
  if (request.method !== 'GET' || !name) return;
  // Other pages can stand at this address too. What is not the game goes to the internet, as if there were no worker.
  if (request.mode === 'navigate' && isPage(name)) event.respondWith(openPage(event));
  else if (isFile(name)) event.respondWith(getFile(request));
});
