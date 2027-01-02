// The living sky: twinkling stars, drifting nebulas, a turning galaxy, northern lights, shooting stars, moving water and a sunrise.
// It is drawn by the graphics chip over the still picture #sky, which stays in place where this cannot run.
const IMAGES = ['space', 'land', 'galaxy', 'planet'];
const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAGMENT = `
precision highp float;
uniform vec2 size;      // of the sky, in CSS pixels: the picture is 4 times as wide as it is high
uniform float ratio, top, screen, pan, time, speed;
uniform vec4 meteor;    // where its head is, and its direction
uniform vec2 trail;     // its length and its light
uniform sampler2D space, land, galaxy, planet;
const float LAKE = .775;

float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 17.1)); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
vec3 light(vec3 a, vec3 b){ return 1. - (1. - a) * (1. - clamp(b, 0., 1.)); }

// One layer of stars. Each square of the grid has at most one, away from the edges, so one look is enough.
vec3 stars(vec2 p, float cell, float few, float big, float seed){
  vec2 g = p / cell, id = floor(g), r = h2(id + seed); if (r.x > few) return vec3(0);
  vec2 q = h2(id + seed + 7.7), d = (fract(g) - .3 - .4 * q) * cell; float k = r.x / few;
  float s = big * (.45 + .75 * k * k), tw = .5 + .5 * sin(time * (1.1 + 3.2 * q.x) + q.y * 40.); tw = mix(1., .25 + 1.1 * tw * tw, .35 + .6 * r.y);
  d.x /= 1. + speed * 2.5; float l = dot(d, d), core = exp(-l / (s * s * .55)), halo = .22 * exp(-sqrt(l) / (s * 2.1));
  vec3 c = r.y < .3 ? vec3(1., .80, .62) : r.y < .62 ? vec3(1., .97, .92) : vec3(.68, .82, 1.);
  float ray = 0.; if (big > 1.5) { vec2 a = abs(d); ray = (exp(-a.x / (s * 3.4) - a.y / (s * .22)) + exp(-a.y / (s * 3.4) - a.x / (s * .22))) * .75 * tw; }
  return (mix(c, vec3(1), core * .6) * (core + halo) + c * ray) * tw * (.45 + .55 * k) * smoothstep(cell * .3, cell * .16, max(abs(d.x) / (1. + speed * 1.2), abs(d.y)));
}
// A thing far away moves less than the sky when the dial turns. at: the place of the dial where it stands at x.
vec2 far(vec2 p, float at, float x, float y, float slow){ return vec2(p.x - (x * screen - (pan - at) * slow), p.y - y * size.y); }

// The sky at p (CSS pixels on the screen), with the mountains
vec3 sky(vec2 p){
  float room = size.x - screen; vec2 uv = vec2((p.x + pan * room) / size.x, p.y / size.y); float X = uv.x, night = 1. - smoothstep(.52, .86, X);
  vec2 w = uv * vec2(26., 7.); vec2 drift = vec2(sin(w.y * 1.7 + time * .11 + sin(w.x + time * .07)), cos(w.x * 1.3 - time * .09 + sin(w.y * 1.4 - time * .06))) * vec2(.0026, .0085);
  vec3 c = texture2D(space, clamp(uv + drift, .001, .999)).rgb; float glow = max(c.r, max(c.g, c.b));
  c *= 1. + night * (.30 * (vn(w * .55 + vec2(time * .05, -time * .04)) - .5) * smoothstep(.2, .7, glow));
  vec2 px = vec2(p.x + pan * room, p.y);
  if (night > .01) {
    vec3 s = stars(vec2(p.x + pan * room * .55, p.y), 13., .6, .72, 3.) * 1.1 + stars(vec2(p.x + pan * room * .72 + 90., p.y), 31., .6, 1.25, 11.) * 1.5 + stars(vec2(p.x + pan * room * .9 + 40., p.y + 20.), 84., .62, 2.3, 23.) * 1.7 + stars(vec2(p.x + pan * room * .95 + 10., p.y + 70.), 190., .8, 3.3, 41.) * 1.7;
    c += s * night * (1. - smoothstep(.62, .78, uv.y));
    vec2 g = far(p, 0., .60, .36, room * .55); float R = size.y * .46;
    if (dot(g, g) < R * R * 1.3) { g = rot(-.5) * g; g.y *= 1.75; g = rot(time * .018) * g / R; if (dot(g, g) < .98) c = light(c, texture2D(galaxy, g * .5 + .5).rgb * 1.25); }
    vec2 m = p - meteor.xy; float along = dot(m, -meteor.zw), side = abs(dot(m, vec2(-meteor.w, meteor.z)));
    if (trail.y > 0. && along > -6.) { float t = clamp(along / trail.x, 0., 1.); c += (vec3(.72, .88, 1.) * exp(-side / (1.5 * (1. - t) + .25)) * (1. - t) * (1. - t) * smoothstep(-2., 0., along) + vec3(1) * exp(-dot(m, m) / 7.)) * trail.y * night; }
  }
  // northern lights, over the teal night
  float north = smoothstep(.29, .38, X) * (1. - smoothstep(.56, .70, X));
  if (north > .01 && uv.y < .62) {
    float x = px.x / size.y; vec3 sum = vec3(0);
    for (int i = 0; i < 3; i++) {
      float f = float(i), base = .36 + .06 * f + .07 * sin(x * (2.1 + f) + time * (.13 + .03 * f) + f * 2.) + .035 * sin(x * 6.3 - time * .21 + f), d = base - uv.y;
      float folds = vn(vec2(x * (15. + 7. * f) + sin(x * 5. + time * .2) * 1.5, time * .22 + f * 9.)), fine = vn(vec2(x * 62. + f * 31., time * .5)), on = .35 + .65 * vn(vec2(x * 1.7 - time * .07, f * 5. + time * .05));
      float curtain = smoothstep(-.016, .012, d) * exp(-max(d, 0.) * (7. - 3. * folds)) * (.30 + .75 * folds * folds + .22 * fine) * on;
      sum += mix(vec3(.16, 1., .62), vec3(.52, .30, 1.), clamp(d * 4.2, 0., 1.)) * curtain;
    }
    c = light(c, sum * north * .95);
  }
  vec2 b = far(p, .305, .66, .33, room * .62); float B = size.y * .40;
  if (abs(b.x) < B * .5 && abs(b.y) < B * .5) { vec4 t = texture2D(planet, b / B + .5); c = c * (1. - t.a) + t.rgb; }
  // the moon, before the morning
  vec2 o = far(p, .60, .80, .33, room * .55); float M = size.y * .052, r = length(o) / M;
  if (r < 9.) {
    c = light(c, vec3(.62, .74, 1.) * (.42 * exp(-max(r - 1., 0.) * .95) + .10 * exp(-max(r - 1., 0.) * .32)) * smoothstep(9., 5., r));
    if (r < 1.04) { vec2 q = o / M; float z = sqrt(max(0., 1. - r * r)), lit = smoothstep(-.06, .5, dot(vec3(q, z), normalize(vec3(.82, .34, .30)))), sea = .74 + .26 * smoothstep(.3, .7, vn(q * 2.6 + 4.) * .65 + vn(q * 7.) * .35); c = mix(c, c * .45 * (1. - lit) + vec3(1., .97, .90) * sea * lit, smoothstep(1.03, .97, r)); }
  }
  // the sun, with slow rays
  vec2 u = vec2((X - .955) * size.x, p.y - .60 * size.y); float l = length(u) / size.y;
  if (X > .6) { float a = atan(u.y, u.x), rays = .5 * vn(vec2(a * 7. + 30., time * .10)) + .5 * vn(vec2(a * 17. - time * .03 + 60., time * .14)); c = light(c, vec3(1., .80, .48) * (rays * rays * .95 * exp(-l * 2.1) + (.10 + .03 * sin(time * .7)) * exp(-l * 3.)) * smoothstep(.6, .8, X)); }
  vec4 hill = uv.y < LAKE ? texture2D(land, vec2(clamp(uv.x, .001, .999), min(uv.y, LAKE - .004))) : vec4(0);
  return c * (1. - hill.a) + hill.rgb;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, top - gl_FragCoord.y) / ratio; float y = p.y / size.y, X = (p.x + pan * (size.x - screen)) / size.x, lake = smoothstep(.16, .30, X) * step(LAKE, y); vec3 c = vec3(0);
  if (lake < 1.) c = sky(p);
  if (lake > 0.) { // the water shows the sky upside down, and moves
    float d = (y - LAKE) / (1. - LAKE), x = X * size.x, k = 1. / (d + .10), w = vn(vec2(x * .018 * k * .5, k * 9. + time * .55)) - .5, w2 = vn(vec2(x * .06 * k * .5 + time * .2, k * 26. - time * .9)) - .5, move = w * .65 + w2 * .45;
    vec3 m = sky(vec2(p.x + move * (5. + 46. * d), (LAKE - .004 - (y - LAKE) * 3.4 - abs(move) * .05 * (.3 + d)) * size.y)) * (.80 - .18 * d + .5 * move) + vec3(0., .006, .03);
    float spark = smoothstep(.80, .97, vn(vec2(x * .16, k * 48. + time * .4)) * .55 + vn(vec2(x * .33 - time * 1.3, k * 70.)) * .5); m += spark * (.10 + m * 1.1) * .8; c = mix(c, m, lake);
  }
  gl_FragColor = vec4(c + (h1(gl_FragCoord.xy + fract(time)) - .5) / 160., 1.);
}`;

const picture = (name) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'img/' + name + '.webp'; });

// still: the picture under the canvas. The result has move(place from 0 to 1) and run(yes or no).
export function livingSky(canvas, still) {
  let gl, at = {}, wanted = false, resting = false, ready = false, loading = false, broken = false, raf = 0, place = 0, size = [1, 1, 1], ratio = 1, quality = 1;
  let last = 0, time = 40 + Math.random() * 400, seen = 0, rate = 0, slow = 0, meteor = null, next = 2.5;
  async function start() {
    if (loading || ready || broken) return; loading = true;
    try {
      // "failIfMajorPerformanceCaveat": without a graphics chip the still picture is better than a slow moving one
      gl ||= canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }); if (!gl) throw new Error('no graphics');
      const info = gl.getExtension('WEBGL_debug_renderer_info'); if (info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) throw new Error('no graphics chip'); // some browsers do not say so
      const images = await Promise.all(IMAGES.map(picture)), program = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(program, s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); }
      gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'link'); gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(program, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      at = Object.fromEntries(['size', 'ratio', 'top', 'screen', 'pan', 'time', 'speed', 'meteor', 'trail', ...IMAGES].map((n) => [n, gl.getUniformLocation(program, n)]));
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      images.forEach((image, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.uniform1i(at[IMAGES[i]], i); });
      ready = true; fit(); wake();
    } catch (e) { broken = true; console.info('The sky stays still:', e?.message || e); }
    loading = false;
  }
  function fit() {
    if (!ready) return; const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.2e6 / (w * h))) * quality; canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); size = [still.offsetWidth, still.offsetHeight, w]; gl.viewport(0, 0, canvas.width, canvas.height); last = 0;
  }
  function shoot(dt) {
    next -= dt; if (!meteor && next < 0) { const right = Math.random() < .5, a = .25 + Math.random() * .45; meteor = { x: size[2] * (right ? Math.random() * .5 : .5 + Math.random() * .5), y: size[1] * (.02 + Math.random() * .22), a: right ? a : Math.PI - a, t: 0, long: .7 + Math.random() * .6, v: size[1] * (.55 + Math.random() * .35) }; next = Math.random() < .2 ? .5 : 3 + Math.random() * 6; }
    if (meteor && (meteor.t += dt) > meteor.long) meteor = null;
  }
  function paint(t) {
    raf = requestAnimationFrame(paint); const since = t - last, quick = Math.abs(place - seen) > 1e-5;
    if (last && !quick && rate < .01 && since < 30) return; // 30 pictures a second are enough while the dial rests
    const dt = last ? Math.min(.1, since / 1000) : 0; if (last) watch(since, quick); last = t; time += dt; rate += ((dt ? Math.min(1, Math.abs(place - seen) / dt * 3.5) : 0) - rate) * Math.min(1, dt * 9); seen = place; shoot(dt);
    gl.uniform2f(at.size, size[0], size[1]); gl.uniform1f(at.screen, size[2]); gl.uniform1f(at.ratio, ratio); gl.uniform1f(at.top, canvas.height); gl.uniform1f(at.pan, place); gl.uniform1f(at.time, time); gl.uniform1f(at.speed, rate);
    const m = meteor, k = m ? m.t / m.long : 0; gl.uniform4f(at.meteor, m ? m.x + Math.cos(m.a) * m.v * m.t : 0, m ? m.y + Math.sin(m.a) * m.v * m.t : 0, m ? Math.cos(m.a) : 1, m ? Math.sin(m.a) : 0); gl.uniform2f(at.trail, m ? size[1] * .26 * Math.min(1, k * 3) + 1 : 1, m ? Math.min(1, k * 6, (1 - k) * 2.5) : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); canvas.classList.add('live');
  }
  // A slow phone gets fewer pixels, and in the end the still picture.
  function watch(ms, quick) { slow = ms > (quick ? 36 : 55) && ms < 500 ? slow + 1 : Math.max(0, slow - .25); if (slow < 14) return; slow = 0; if (quality > .5) { quality *= .7; fit(); } else { broken = true; wake(); } }
  function wake() { cancelAnimationFrame(raf); last = 0; slow = 0; const on = wanted && ready && !broken; if (!on) canvas.classList.remove('live'); if (on && !resting && !document.hidden) raf = requestAnimationFrame(paint); }
  document.addEventListener('visibilitychange', wake);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; wake(); }); canvas.addEventListener('webglcontextrestored', start);
  return { move(p) { place = p; }, fit, works: () => !broken, rest(yes) { if (resting !== yes) { resting = yes; wake(); } }, run(yes) { if (yes === wanted) return; wanted = yes; if (yes && !ready) start(); else wake(); } };
}
