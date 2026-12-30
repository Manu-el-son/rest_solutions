import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { range, lerp, ease } from '../lib.jsx';
import { MARK_PATHS } from '../assets/logo.js';

/*
  One tall rectangular slab (portrait: taller than wide) drives the scroll story.
    0.00–0.11  hero: sits small on the left, floats, glides to centre
    0.10–0.32  full spin, swells, then settles on the left beside the statements
    0.30–0.74  turns slowly as each statement passes
    0.74–0.83  returns to centre and turns to show its back face
    0.82–0.97  grows until its navy face fills the screen (collage appears on it)
  update(p, t) receives the scroll progress p (0..1) of the pinned section.
*/

const NAVY = '#040720';
const IVORY = '#F5EFE6';
const AZURE = '#0052BF';
const JADE = '#1B6E58';

const W = 1; // slab width
const H = 1.62; // slab height (taller than wide)
const D = 0.2; // slab depth

/** Draw a face texture: navy panel, guideline grid (as in the brand PDF), mark and labels. */
function makeFace({ back = false } = {}) {
  const cw = 1024;
  const ch = Math.round(cw * (H / W));
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const draw = () => {
    // Deep Azure face so the slab stands out on the navy page
    const grad = g.createLinearGradient(0, 0, cw * 0.4, ch);
    grad.addColorStop(0, '#0a5fd0');
    grad.addColorStop(1, AZURE);
    g.fillStyle = grad;
    g.fillRect(0, 0, cw, ch);

    // guideline grid
    g.strokeStyle = 'rgba(245,239,230,0.34)';
    g.lineWidth = 2;
    const gx = [cw * 0.12, cw * 0.88];
    const gy = back ? [ch * 0.1, ch * 0.9] : [ch * 0.16, ch * 0.72];
    gx.forEach((x) => {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, ch);
      g.stroke();
    });
    gy.forEach((y) => {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(cw, y);
      g.stroke();
    });

    g.fillStyle = IVORY;
    g.textBaseline = 'alphabetic';
    if (!back) {
      // the R eagle mark, sitting on the lower guideline
      const mw = cw * 0.56;
      const s = mw / 556;
      const mh = 743.56 * s;
      g.save();
      g.translate(gx[0] + 4, gy[1] - mh);
      g.scale(s, s);
      MARK_PATHS.forEach((d) => g.fill(new Path2D(d)));
      g.restore();
      g.font = `400 ${cw * 0.034}px "Space Mono", monospace`;
      g.fillText('REST SOLUTIONS', gx[0] + 4, gy[0] - cw * 0.03);
      g.fillStyle = 'rgba(245,239,230,0.72)';
      g.fillText('AUTOMATION · IOT · SECURITY', gx[0] + 4, gy[1] + cw * 0.07);
      g.fillStyle = NAVY;
      g.fillRect(gx[1] - cw * 0.03, gy[0] - cw * 0.058, cw * 0.03, cw * 0.03);
    } else {
      g.font = `400 ${cw * 0.03}px "Space Mono", monospace`;
      g.fillText('REST OPERATIONS · LIVE', gx[0] + 4, gy[0] - cw * 0.03);
      g.fillStyle = 'rgba(245,239,230,0.72)';
      g.fillText('6 SITES · 128 ASSETS', gx[0] + 4, gy[1] + cw * 0.06);
      g.fillStyle = JADE;
      g.beginPath();
      g.arc(gx[1] - cw * 0.015, gy[0] - cw * 0.042, cw * 0.014, 0, Math.PI * 2);
      g.fill();
    }
    tex.needsUpdate = true;
  };
  draw();
  // redraw once the brand fonts are ready so labels use Space Mono
  document.fonts?.ready.then(draw);
  return tex;
}

export class Scene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.05, 80);
    this.camera.position.set(0, 0, 6);

    this.scene.add(new THREE.HemisphereLight(0xfff8ef, 0x2a2f55, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 6);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color('#9cc3ff'), 2.2);
    rim.position.set(-5, 1, -3);
    this.scene.add(rim);
    const fill = new THREE.DirectionalLight(0xf5efe6, 0.6);
    fill.position.set(-3, -4, 4);
    this.scene.add(fill);

    this._buildSlab();
    this.resize();
  }

  _buildSlab() {
    const geo = new RoundedBoxGeometry(W, H, D, 6, 0.045);
    const side = new THREE.MeshStandardMaterial({ color: '#0a3f9a', roughness: 0.3, metalness: 0.35 });
    const faceMat = (map) =>
      // unlit, so the face shows the exact brand azure
      new THREE.MeshBasicMaterial({ map });
    // BoxGeometry face order: +x, -x, +y, -y, +z (front), -z (back)
    const front = makeFace();
    const back = makeFace({ back: true });
    this.mats = [side, side, side, side, faceMat(front), faceMat(back)];
    this.slab = new THREE.Mesh(geo, this.mats);
    this.group = new THREE.Group();
    this.group.add(this.slab);
    this.scene.add(this.group);

    // soft contact shadow under the slab
    const sc = document.createElement('canvas');
    sc.width = sc.height = 128;
    const sg = sc.getContext('2d');
    const grd = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
    // soft azure glow under the slab (a dark shadow would vanish on navy)
    grd.addColorStop(0, 'rgba(0,82,191,0.55)');
    grd.addColorStop(1, 'rgba(0,82,191,0)');
    sg.fillStyle = grd;
    sg.fillRect(0, 0, 128, 128);
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 0.35),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    this.scene.add(this.shadow);
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.mobile = w < 768;
  }

  _half(d = 6) {
    const hh = d * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    return { hh, hw: hh * this.camera.aspect };
  }

  update(p, time) {
    const { hh, hw } = this._half();
    const m = this.mobile;
    const g = this.group;

    // key poses: [x, y, scale]
    const hero = m ? [0, hh * 0.42, Math.min(0.62, hw * 0.55)] : [-hw * 0.54, 0, 0.5];
    const centre = m ? [0, hh * 0.1, Math.min(1.0, hw * 0.85)] : [0, 0, 1.05];
    const side = m ? [0, hh * 0.18, Math.min(1.05, hw * 0.9)] : [-hw * 0.5, 0, 1.3];
    const fill = Math.max((2 * hw) / W, (2 * hh) / H) * 1.18;

    const a = ease.inOut(range(p, 0, 0.11)); // hero → centre
    const b = range(p, 0.1, 0.32); // spin & move to side
    const pan = range(p, 0.3, 0.74); // statements
    const c = ease.inOut(range(p, 0.74, 0.83)); // back to centre, turn around
    const d = ease.inOut(range(p, 0.82, 0.97)); // grow to fill

    let x = lerp(hero[0], centre[0], a);
    let y = lerp(hero[1], centre[1], a);
    let s = lerp(hero[2], centre[2], a);

    const bb = ease.inOut(b);
    x = lerp(x, side[0], bb);
    y = lerp(y, side[1], bb);
    s = lerp(s, side[2], bb) * (1 + Math.sin(b * Math.PI) * 0.25);

    x = lerp(x, 0, c);
    y = lerp(y, 0, c);
    s = lerp(s, centre[2] * 1.05, c);
    s = lerp(s, fill, ease.in(d) * 0.4 + d * 0.6);

    // gentle idle float, faded out as the slab locks to camera
    const lock = Math.max(c, d);
    const idle = 1 - lock;
    y += Math.sin(time * 0.9) * 0.05 * idle;

    // rotation
    const heroY = -0.45 + Math.sin(time * 0.5) * 0.18; // three-quarter view, breathing
    let ry =
      heroY * (1 - bb) + // hero pose
      bb * (Math.PI * 2 - 0.35) + // one full turn, landing slightly angled
      pan * Math.PI * 1.25; // slow turn while the statements pass
    // final: square to the camera showing the back face (ry = 3π)
    ry = lerp(ry, Math.PI * 3, c);
    const rx = lerp(lerp(0.12, 0.05, a) + Math.sin(time * 0.6) * 0.04 * idle, 0, lock) + Math.sin(b * Math.PI) * 0.25;
    const rz = lerp(lerp(-0.08, 0.02, a), 0, lock) + Math.sin(b * Math.PI) * -0.18 + Math.sin(pan * Math.PI) * 0.05 * (1 - c);

    g.position.set(x, y, 0);
    g.scale.setScalar(s);
    g.rotation.set(rx, ry, rz);

    // contact shadow follows below, fades when the slab grows
    this.shadow.position.set(x, y - (H / 2) * s - 0.22 * s, -0.2);
    this.shadow.scale.setScalar(s);
    this.shadow.material.opacity = (1 - lock) * (1 - Math.sin(b * Math.PI) * 0.6);

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) [].concat(o.material).forEach((mm) => mm.dispose());
    });
  }
}
