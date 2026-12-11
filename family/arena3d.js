// ─────────────────────────────────────────────────────────────
//  Pocket Arena · the 3D toy court for Family Badminton #5
//  Three.js + GSAP, both served from ./vendor (no CDN needed).
//  Battery-friendly: renders at most 30 fps, pauses when the court is
//  off-screen or the tab is hidden, and reports if the phone is too slow
//  so the page can switch to the lite (still image) version.
// ─────────────────────────────────────────────────────────────
import * as THREE from './vendor/three.module.min.js';

function loadGsap(){
  if(window.gsap) return Promise.resolve(window.gsap);
  return new Promise((ok, fail) => {
    const s = document.createElement('script'); s.src = new URL('./vendor/gsap.min.js', import.meta.url).href;
    s.onload = () => ok(window.gsap); s.onerror = fail; document.head.appendChild(s);
  });
}

// toy colours: a richer version of each player's pastel
const TOY = { Mama:'#FFB26B', Kishan:'#3FD4A0', Jishnu:'#5BB8F5', Rasheed:'#8C7CF0', Geeta:'#FF7FA6' };

export async function start(host, { players, onSlow, capture = false } = {}){
  const gsap = await loadGsap();
  const W = () => host.clientWidth, H = () => host.clientHeight;

  const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:'low-power', preserveDrawingBuffer:capture });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, capture ? 2 : 1.75));
  renderer.setSize(W(), H());
  renderer.domElement.className = 'arena-canvas';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, W() / H(), 0.1, 200);
  const look = new THREE.Vector3(0, 0.6, 0);
  camera.position.set(0, 34, -6); camera.lookAt(look);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xffd2b0, 1.25));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(6, 12, -5); scene.add(sun);

  const root = new THREE.Group(); scene.add(root);
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color:c, roughness:.55, metalness:0, ...o });
  const add = (geo, m, x = 0, y = 0, z = 0, parent = root) => { const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); parent.add(me); return me; };

  // ── diorama: wooden plinth, green court, white lines ──
  add(new THREE.BoxGeometry(10.4, 0.6, 16), mat('#F2C08A'), 0.9, -0.85, 0);
  add(new THREE.BoxGeometry(10.8, 0.12, 16.4), mat('#E2A66C'), 0.9, -1.2, 0);
  const green = mat('#2FB67C'), dark = mat('#1E8A5C');
  add(new THREE.BoxGeometry(6.6, 0.5, 14), [dark, dark, green, dark, dark, dark], 0, -0.3, 0);
  const lineM = mat('#FFFFFF', { roughness:.4 });
  const line = (w, d, x, z) => add(new THREE.BoxGeometry(w, 0.012, d), lineM, x, -0.044, z);
  [-3.05, 3.05, -2.59, 2.59].forEach(x => line(0.05, 13.4, x, 0));
  [-6.7, 6.7, -5.94, 5.94, -1.98, 1.98].forEach(z => line(6.15, 0.05, 0, z));
  line(0.05, 4.72, 0, 4.34); line(0.05, 4.72, 0, -4.34);

  // net: two posts, a see-through mesh and the white tape
  const postM = mat('#F5F5F5');
  [-3.2, 3.2].forEach(x => add(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 10), postM, x, 0.75, 0));
  const nc = document.createElement('canvas'); nc.width = 256; nc.height = 64; const nx = nc.getContext('2d');
  nx.strokeStyle = 'rgba(30,30,40,.75)'; nx.lineWidth = 2;
  for(let i = 0; i <= 256; i += 8){ nx.beginPath(); nx.moveTo(i, 0); nx.lineTo(i, 64); nx.stroke(); }
  for(let j = 0; j <= 64; j += 8){ nx.beginPath(); nx.moveTo(0, j); nx.lineTo(256, j); nx.stroke(); }
  const netTex = new THREE.CanvasTexture(nc); netTex.wrapS = THREE.RepeatWrapping; netTex.repeat.set(3, 1);
  add(new THREE.PlaneGeometry(6.3, 0.76), new THREE.MeshBasicMaterial({ map:netTex, transparent:true, side:THREE.DoubleSide, depthWrite:false }), 0, 1.15, 0);
  add(new THREE.BoxGeometry(6.4, 0.07, 0.04), lineM, 0, 1.53, 0);

  // bench + water bottle for whoever is resting
  add(new THREE.BoxGeometry(0.9, 0.12, 2.6), mat('#8C5A3C'), 4.75, 0.38, 0);
  [-1, 1].forEach(s => add(new THREE.BoxGeometry(0.8, 0.4, 0.12), mat('#6E4429'), 4.75, 0.12, s * 1.1));
  add(new THREE.CylinderGeometry(0.08, 0.08, 0.32, 12), mat('#4FC3F7', { roughness:.2 }), 4.75, 0.6, 0.9);

  // scoreboard behind the far baseline (a canvas texture we redraw)
  const sbC = document.createElement('canvas'); sbC.width = 512; sbC.height = 160; const sbx = sbC.getContext('2d');
  const sbTex = new THREE.CanvasTexture(sbC); sbTex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Group(); board.position.set(0, 0, 7.75); root.add(board);
  add(new THREE.BoxGeometry(4.6, 1.5, 0.18), mat('#25223A'), 0, 1.6, 0, board);
  const face = add(new THREE.PlaneGeometry(4.4, 1.3), new THREE.MeshBasicMaterial({ map:sbTex }), 0, 1.6, -0.1, board); face.rotation.y = Math.PI;
  [-1.8, 1.8].forEach(x => add(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 8), mat('#25223A'), x, 0.42, 0, board));
  function drawBoard(top, bottom){
    sbx.fillStyle = '#25223A'; sbx.fillRect(0, 0, 512, 160);
    sbx.fillStyle = '#FF7A59'; sbx.fillRect(0, 0, 512, 8);
    sbx.textAlign = 'center'; sbx.fillStyle = '#FFE27A'; sbx.font = '700 44px Inter, sans-serif'; sbx.fillText(top, 256, 70);
    sbx.fillStyle = '#FFFFFF'; sbx.font = '600 30px Inter, sans-serif';
    let t = bottom; while(sbx.measureText(t).width > 480 && t.length > 4) t = t.slice(0, -2) + '…';
    sbx.fillText(t, 256, 122); sbTex.needsUpdate = true;
  }
  drawBoard('ARENA 89', 'Pocket Arena · Family Badminton');

  // floating candy shapes around the model
  const floaters = [];
  const shapes = [new THREE.IcosahedronGeometry(0.42, 0), new THREE.OctahedronGeometry(0.4, 0), new THREE.TorusGeometry(0.32, 0.12, 10, 24), new THREE.DodecahedronGeometry(0.36, 0)];
  const candy = ['#FF7A59', '#FFE27A', '#8C7CF0', '#3FD4A0', '#FF7FA6', '#5BB8F5'];
  [[-5.2, 3.2, -5], [-5.6, 4.4, 3], [-6.2, 5.4, -7.5], [7.2, 3.1, 4.8], [-4.4, 5.6, 7.5], [5.4, 5.8, 8.2], [-6.4, 2.4, -1], [2.4, 6.4, -7.8]].forEach(([x, y, z], k) => {
    const m = add(shapes[k % 4], mat(candy[k % candy.length], { roughness:.3, flatShading:true }), x, y, z);
    floaters.push({ m, y, sp:.6 + (k % 3) * .25, ph:k });
  });

  // ── toy players ──
  const skin = mat('#FFE0C2');
  const label = (name, col) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 80; const x = c.getContext('2d');
    x.font = '800 40px Inter, sans-serif'; const w = Math.min(240, x.measureText(name).width + 44);
    const L = (256 - w) / 2; x.fillStyle = col; x.beginPath(); x.arc(L + 30, 40, 30, Math.PI / 2, Math.PI * 1.5); x.arc(L + w - 30, 40, 30, -Math.PI / 2, Math.PI / 2); x.closePath(); x.fill();
    x.fillStyle = '#25223A'; x.textAlign = 'center'; x.fillText(name, 128, 54);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:t, depthTest:false })); s.scale.set(1.9, 0.6, 1); s.renderOrder = 5; return s;
  };
  const shadowM = new THREE.MeshBasicMaterial({ color:0x000000, transparent:true, opacity:.18, depthWrite:false });
  const figs = {};
  players.forEach(name => {
    const g = new THREE.Group(); root.add(g);
    const col = TOY[name] || '#FF7A59';
    const body = add(new THREE.CapsuleGeometry(0.3, 0.5, 6, 14), mat(col), 0, 0.55, 0, g);
    add(new THREE.SphereGeometry(0.27, 20, 14), skin, 0, 1.33, 0, g);
    add(new THREE.SphereGeometry(0.29, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.3), mat(col), 0, 1.38, 0, g);  // cap
    [-0.09, 0.09].forEach(ex => add(new THREE.SphereGeometry(0.035, 8, 6), mat('#25223A'), ex, 1.36, 0.25, g));
    const arm = new THREE.Group(); arm.position.set(0.32, 0.85, 0); g.add(arm);
    add(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8), mat('#25223A'), 0, 0.25, 0.05, arm);
    const head = add(new THREE.TorusGeometry(0.18, 0.025, 8, 24), mat('#FF5E8A'), 0, 0.68, 0.05, arm);
    add(new THREE.CircleGeometry(0.17, 20), new THREE.MeshBasicMaterial({ color:0xffffff, transparent:true, opacity:.45, side:THREE.DoubleSide }), 0, 0.68, 0.05, arm);
    arm.rotation.z = -0.35;
    const sh = add(new THREE.CircleGeometry(0.42, 24), shadowM, 0, -0.04, 0, g); sh.rotation.x = -Math.PI / 2;
    const tag = label(name, '#FFFFFF'); tag.position.set(0, 2.15, 0); g.add(tag);
    g.position.set(4.75, 0, 0); g.userData = { arm, body, name };
    figs[name] = g;
  });

  // court spots: team a on the near side (z < 0), team b on the far side
  const SPOT = { a:[[-1.3, -3.4], [1.3, -4.6]], b:[[1.3, 3.4], [-1.3, 4.6]] };
  const benchSpot = [4.75, 0];
  let lineup = null, rallyOn = false;

  // ── shuttle ──
  const shuttle = new THREE.Group(); root.add(shuttle);
  const cork = add(new THREE.SphereGeometry(0.075, 14, 10), mat('#FFD08A'), 0, 0, 0, shuttle);
  const skirt = add(new THREE.CylinderGeometry(0.16, 0.06, 0.24, 16, 1, true), new THREE.MeshStandardMaterial({ color:0xffffff, side:THREE.DoubleSide, roughness:.8 }), 0, 0, -0.15, shuttle);
  skirt.rotation.x = Math.PI / 2; cork.scale.setScalar(1.2); shuttle.scale.setScalar(1.6); shuttle.visible = false;
  let fl = null;   // current flight
  function racketTip(g){ const p = new THREE.Vector3(); g.userData.arm.children[1].getWorldPosition(p); root.worldToLocal(p); return p; }
  function nextFlight(fromName){
    if(!lineup) return;
    const fromTeam = lineup.a.includes(fromName) ? 'a' : 'b', other = fromTeam === 'a' ? lineup.b : lineup.a;
    const to = other[Math.random() < .5 ? 0 : 1];
    const p0 = racketTip(figs[fromName]), tg = figs[to].position;
    const p1 = new THREE.Vector3(tg.x + 0.32, 1.5, tg.z);
    fl = { p0, p1, t:0, dur:0.95 + Math.random() * 0.35, h:2.2 + Math.random() * 1.4, to };
    shuttle.visible = true;
  }
  function swing(name){ const a = figs[name].userData.arm; gsap.fromTo(a.rotation, { x:0.9 }, { x:-1.1, duration:.16, yoyo:true, repeat:1, ease:'power2.out' }); }

  // ── camera views (tap the court to cycle) ──
  const VIEWS = [
    { p:[10, 10, -15.8], l:[0.5, -0.8, 0.4] },
    { p:[14.5, 4.2, 0.5], l:[0, 0.6, 0] },
    { p:[0.01, 20, 0.5], l:[0, 0, 0.5] },
    { p:[-2.2, 2.6, -11], l:[0, 1.1, 2] },
  ];
  let view = 0, moving = false;
  function goView(k, dur = 1.6){
    view = k; moving = true; const v = VIEWS[k];
    gsap.to(camera.position, { x:v.p[0], y:v.p[1], z:v.p[2], duration:dur, ease:'power3.inOut', onComplete:() => moving = false });
    gsap.to(look, { x:v.l[0], y:v.l[1], z:v.l[2], duration:dur, ease:'power3.inOut' });
  }
  const onTap = () => goView((view + 1) % VIEWS.length, 1.3);
  renderer.domElement.addEventListener('click', onTap);
  // intro: swoop down from the sky onto the court
  goView(0, capture ? 0.01 : 2.6);

  // ── public: move players for a round, celebrate a result ──
  function setLineup(r, info = {}){
    drawBoard(info.top || 'ARENA 89', info.bottom || '');
    if(!r){ // all done: everyone lines up at the net for a bow
      lineup = null; shuttle.visible = false; fl = null;
      // a row square-on to the main camera, so nobody hides behind anyone
      const cam = VIEWS[0].p, dx = cam[0], dz = cam[2], len = Math.hypot(dx, dz), px = -dz / len, pz = dx / len;
      players.forEach((n, k) => walk(n, 0.4 + (k - 2) * 1.35 * px, -1.7 + (k - 2) * 1.35 * pz, Math.atan2(dx, dz)));
      return;
    }
    const changed = !lineup || r.a.join() !== lineup.a.join() || r.b.join() !== lineup.b.join();
    lineup = { a:r.a, b:r.b, sit:r.sit };
    r.a.forEach((n, k) => walk(n, SPOT.a[k][0], SPOT.a[k][1], 0));
    r.b.forEach((n, k) => walk(n, SPOT.b[k][0], SPOT.b[k][1], Math.PI));
    r.sit.forEach(n => walk(n, benchSpot[0], benchSpot[1], -Math.PI / 2, true));
    if(changed){ fl = null; shuttle.visible = false; setTimeout(() => lineup && !fl && nextFlight(r.a[0]), 1500); }
  }
  function walk(name, x, z, ry, sit = false){
    const g = figs[name]; if(!g) return;
    const d = Math.hypot(g.position.x - x, g.position.z - z);
    if(d < 0.01 && Math.abs(g.rotation.y - ry) < 0.01) return;
    const dur = capture ? 0.01 : Math.min(1.6, 0.5 + d * 0.12);
    gsap.to(g.position, { x, z, duration:dur, ease:'power2.inOut' });
    gsap.to(g.rotation, { y:ry, duration:Math.min(dur, .6) });
    gsap.to(g.position, { y:sit ? 0.32 : 0, duration:dur, ease:'power2.inOut' });
    if(!capture && d > 0.5) gsap.fromTo(g.userData.body.position, { y:0.55 }, { y:0.7, duration:.14, yoyo:true, repeat:Math.max(1, Math.round(dur / .14) - 1) });
  }
  // confetti made of little candy squares
  const conf = [];
  const confGeo = new THREE.PlaneGeometry(0.14, 0.09);
  function celebrate(winners = []){
    winners.forEach((n, k) => { const g = figs[n]; if(!g) return;
      gsap.timeline({ delay:k * .08 }).to(g.position, { y:'+=1.1', duration:.28, ease:'power2.out', yoyo:true, repeat:3 })
        .to(g.rotation, { y:`+=${Math.PI * 2}`, duration:.9, ease:'power1.inOut' }, 0); });
    for(let k = 0; k < 70; k++){
      const m = new THREE.Mesh(confGeo, new THREE.MeshBasicMaterial({ color:candy[k % candy.length], side:THREE.DoubleSide }));
      m.position.set((Math.random() - .5) * 7, 5 + Math.random() * 3, (Math.random() - .5) * 10);
      m.userData = { vy:-(1.5 + Math.random() * 1.5), vx:(Math.random() - .5) * 0.8, spin:Math.random() * 6, life:3.2 };
      root.add(m); conf.push(m);
    }
    if(view !== 0 && !moving) goView(0, 1.1);
  }

  // ── loop: max 30 fps, paused when hidden or scrolled away ──
  const clock = new THREE.Clock(); let acc = 0, raf = 0, visible = true, alive = true, t = 0;
  const fps = { frames:0, time:0, checked:false };
  function frame(){
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1); acc += dt;
    if(acc < 1 / 31) return;
    const step = acc; acc = 0; t += step;
    root.rotation.y = Math.sin(t * 0.22) * 0.1;
    floaters.forEach(f => { f.m.position.y = f.y + Math.sin(t * f.sp + f.ph) * 0.35; f.m.rotation.x += step * .5; f.m.rotation.y += step * .7; });
    if(fl){
      fl.t += step / fl.dur; const k = Math.min(fl.t, 1);
      const p = new THREE.Vector3().lerpVectors(fl.p0, fl.p1, k); p.y += Math.sin(Math.PI * k) * fl.h;
      const next = new THREE.Vector3().lerpVectors(fl.p0, fl.p1, Math.min(k + .02, 1)); next.y += Math.sin(Math.PI * Math.min(k + .02, 1)) * fl.h;
      shuttle.position.copy(p); if(k < 1) shuttle.lookAt(root.localToWorld(next.clone()));
      if(k >= 1){ const who = fl.to; swing(who); fl = null; setTimeout(() => lineup && !fl && nextFlight(who), 160); }
    }
    for(let i = conf.length - 1; i >= 0; i--){ const m = conf[i], u = m.userData; u.life -= step;
      m.position.y += u.vy * step; m.position.x += u.vx * step; m.rotation.x += u.spin * step; m.rotation.y += u.spin * .7 * step;
      if(u.life <= 0 || m.position.y < -0.2){ root.remove(m); m.material.dispose(); conf.splice(i, 1); } }
    camera.lookAt(look);
    renderer.render(scene, camera);
    // watchdog: after the intro, a phone that can't keep ~22 fps gets the lite version
    if(!fps.checked && t > 3.2){ fps.frames++; fps.time += step;
      if(fps.time > 3){ fps.checked = true; const f = fps.frames / fps.time; api.fps = f; if(f < 22 && onSlow) onSlow(f); } }
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; toggle(); }, { threshold:0.05 }); io.observe(host);
  const onVis = () => toggle();
  document.addEventListener('visibilitychange', onVis);
  function toggle(){
    const run = alive && visible && !document.hidden;
    if(run && !raf){ clock.getDelta(); raf = requestAnimationFrame(frame); }
    if(!run && raf){ cancelAnimationFrame(raf); raf = 0; }
  }
  // narrow phone screens get a wider lens so the whole court still fits
  const onResize = () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.fov = Math.min(54, 34 * Math.max(1, 1.4 / camera.aspect)); camera.updateProjectionMatrix(); };
  window.addEventListener('resize', onResize); onResize();
  toggle();

  const api = {
    fps:null, setLineup, celebrate, goView,
    renderNow(){ camera.lookAt(look); renderer.render(scene, camera); return renderer.domElement; },
    dispose(){
      alive = false; toggle(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', onResize);
      lineup = null; fl = null;
      [camera.position, look, ...Object.values(figs).flatMap(g => [g.position, g.rotation, g.userData.body.position, g.userData.arm.rotation])].forEach(o => gsap.killTweensOf(o));
      renderer.domElement.remove();
      scene.traverse(o => { if(o.geometry) o.geometry.dispose(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { if(x.map) x.map.dispose(); x.dispose(); }); });
      renderer.dispose(); renderer.forceContextLoss();
    },
  };
  return api;
}
