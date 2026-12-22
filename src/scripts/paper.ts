// Forty invoices, in 3D. A small WebGL2 drawing of paper sheets that bend and catch the light, plus the
// logo as a solid gate for them to pass through. One world unit is one CSS pixel on the plane z = 0, with
// the origin in the middle of the canvas and y going up, so sheets can start and land on real page elements.
// Used by the opening (CopyPaste.astro) and by the scene further down (Film.astro).

export interface Sheet {
  x: number; y: number; z: number;     // where its middle is
  rx: number; ry: number; rz: number;  // which way it's turned
  h: number;                           // how tall it is
  bend: number; dir: number;           // how far it curls, in radians, and which way across the sheet
  art: number;                         // which invoice is printed on it
  hot: number;                         // orange edge: it needs a person
  tick: number;                        // a tick in the corner: it matched
  ring: number;                        // how much of the ring around the problem is drawn
  dim: number; a: number;              // sunk into the background, and faded out
}
export const sheet = (over: Partial<Sheet> = {}): Sheet => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, h: 200, bend: 0, dir: 0, art: 0, hot: 0, tick: 0, ring: 0, dim: 0, a: 1, ...over });

export interface Gate { x: number; y: number; z: number; rx: number; ry: number; rz: number; size: number; knot: number; glow: number; a: number }

const ROT = `mat3 turn(vec3 r){vec3 c=cos(r),s=sin(r);
  return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);}
vec4 place(vec3 p){float d=view.z-p.z,n=view.z*.05,f=view.z*4.;return vec4(p.x*2.*view.z/view.x,p.y*2.*view.z/view.y,((f+n)*d-2.*f*n)/(f-n),d);}`;

const SHEET_V = `#version 300 es
uniform vec3 view;uniform float wide;
layout(location=0) in vec2 q;layout(location=1) in vec3 at;layout(location=2) in vec3 spin;layout(location=3) in vec4 shape;layout(location=4) in vec4 look;layout(location=5) in float fade;
out vec2 uv;out vec3 nor;out vec3 pos;flat out vec4 lk;flat out float al;flat out float rg;
${ROT}
void main(){
  vec2 p=(q-.5)*shape.x*vec2(wide,1.),d=vec2(cos(shape.z),sin(shape.z));
  float k=shape.y/shape.x,t=dot(p,d),a=t*k;
  vec3 v=vec3(p,0.),n=vec3(0.,0.,1.);
  if(abs(shape.y)>.001){v=vec3(p+d*(sin(a)/k-t),(1.-cos(a))/k);n=vec3(-d*sin(a),cos(a));}
  mat3 r=turn(spin);
  pos=r*v+at;nor=r*n;uv=q;lk=look;al=fade;rg=shape.w;
  gl_Position=place(pos);
}`;

const SHEET_F = `#version 300 es
precision highp float;
uniform sampler2D art;uniform vec4 gate;uniform vec3 through;uniform float reach;
uniform vec4 rings[3];
in vec2 uv;in vec3 nor;in vec3 pos;flat in vec4 lk;flat in float al;flat in float rg;out vec4 o;
const vec3 HOT=vec3(.882,.471,.184),NAVY=vec3(.086,.129,.165);
void main(){
  vec2 cell=vec2(mod(lk.x,4.),floor(lk.x/4.));
  vec3 ink=texture(art,(cell+vec2(uv.x,1.-uv.y))/vec2(4.,3.)).rgb;
  vec3 c=gl_FrontFacing?ink:mix(vec3(.90,.925,.94),ink,.07);
  vec3 n=normalize(gl_FrontFacing?nor:-nor);
  float lit=dot(n,normalize(vec3(.34,.5,.8)));
  c*=.66+.41*clamp(lit,0.,1.);
  // The light in the gate passes over each sheet like a scanner.
  vec3 away=pos-gate.xyz;float deep=dot(away,through);
  float g=exp(-pow(deep/(reach*.07),2.))*gate.w*(1.-smoothstep(reach*.42,reach*.55,length(away-deep*through)));
  c=mix(c,vec3(1.,.70,.42),clamp(g,0.,1.)*.85);
  float w=max(fwidth(uv.y),.0005);
  vec2 e=min(uv,1.-uv)*vec2(.7071,1.);
  float edge=min(e.x,e.y);
  c*=1.-.16*(1.-smoothstep(0.,.006+w,edge));
  c=mix(c,HOT,(1.-smoothstep(.016,.016+w*1.5,edge))*lk.y);
  // The ring round whatever is wrong, drawn on as if by hand.
  if(rg>.001&&lk.x>7.5&&gl_FrontFacing){
    vec4 q=rings[int(lk.x)-8];
    vec2 t=(uv-q.xy)*vec2(.7071,1.);
    float an=atan(t.y/q.w,t.x/q.z),wob=1.+.045*sin(an*2.+.8)+.03*sin(an*3.),l=length(t/q.zw);
    float d=abs(l-wob)*l/max(length(t/(q.zw*q.zw)),1e-4);
    float on=step(mod(an+2.2,6.2832)/6.2832,rg);
    c=mix(c,HOT,(1.-smoothstep(.0055,.0055+w*1.3,d))*on);
  }
  // Tick, bottom right
  if(lk.z>.001&&gl_FrontFacing){
    vec2 t=(vec2(uv.x,uv.y)-vec2(.80,.135))*vec2(.7071,1.);
    float r=length(t)-.085*lk.z;
    c=mix(c,HOT,1.-smoothstep(-w,w,r));
    vec2 a=vec2(-.042,.002),b=vec2(-.012,-.03),d2=vec2(.044,.034);
    vec2 pa=t-a,ba=b-a,pb=t-b,bb=d2-b;
    float l=min(length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)),length(pb-bb*clamp(dot(pb,bb)/dot(bb,bb),0.,1.)));
    c=mix(c,NAVY,(1.-smoothstep(.011,.011+w,l))*step(.98,lk.z));
  }
  c=mix(c,NAVY*1.15,max(lk.w,clamp((-pos.z-120.)/2200.,0.,.55)));
  o=vec4(c,1.)*al;
}`;

const SOLID_V = `#version 300 es
uniform vec3 view;uniform vec3 at;uniform vec3 spin;uniform float size;
layout(location=0) in vec3 q;layout(location=1) in vec3 m;out vec3 nor;
${ROT}
void main(){mat3 r=turn(spin);nor=r*m;gl_Position=place(r*(q*size)+at);}`;
const SOLID_F = `#version 300 es
precision highp float;uniform vec4 colour;uniform float glow;in vec3 nor;out vec4 o;
void main(){vec3 n=normalize(nor);float l=.42+.62*clamp(dot(n,normalize(vec3(.34,.5,.8))),0.,1.);
  vec3 c=colour.rgb*mix(l,1.,glow*.5);o=vec4(c,1.)*colour.a;}`;

const BEAM_V = `#version 300 es
uniform vec3 view;uniform vec3 at;uniform vec3 spin;uniform float size;out vec2 q;
${ROT}
void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=place(turn(spin)*vec3(q*size*.33,0.)+at);}`;
const BEAM_F = `#version 300 es
precision highp float;uniform float glow;in vec2 q;out vec4 o;
void main(){vec2 e=1.-abs(q);float f=smoothstep(0.,.25,min(e.x,e.y)),r=.10+.16*pow(max(abs(q.x),abs(q.y)),3.);
  o=vec4(vec3(.94,.52,.24)*r,r*.55)*f*glow;}`;

type Pair = [number, number, number, number]; // outer x,y and inner x,y

// A flat ribbon given some depth: the front, the back and the sides. Where the edge curves, the light runs smoothly round it.
function solid(pairs: Pair[], depth: number) {
  const p: number[] = [], n: number[] = [], z = depth / 2;
  const quad = (v: number[][], m: number[][]) => { for (const i of [0, 1, 2, 0, 2, 3]) { p.push(...v[i]); n.push(...m[i]); } };
  const F = [0, 0, 1], B = [0, 0, -1];
  for (let i = 0; i < pairs.length - 1; i++) {
    const [ax, ay, bx, by] = pairs[i], [cx, cy, dx, dy] = pairs[i + 1];
    quad([[ax, ay, z], [bx, by, z], [dx, dy, z], [cx, cy, z]], [F, F, F, F]);
    quad([[ax, ay, -z], [cx, cy, -z], [dx, dy, -z], [bx, by, -z]], [B, B, B, B]);
  }
  for (const k of [0, 2]) {
    // The way each stretch of this edge faces, away from the other edge.
    const face = pairs.slice(1).map((q, i) => {
      const r = pairs[i], x = q[k] - r[k], y = q[k + 1] - r[k + 1], l = Math.hypot(x, y) || 1;
      const s = (y / l) * (r[k] - r[2 - k]) - (x / l) * (r[k + 1] - r[3 - k]) < 0 ? -1 : 1;
      return [(y / l) * s, (-x / l) * s, 0];
    });
    const soft = (a: number[], b?: number[]) => { if (!b || a[0] * b[0] + a[1] * b[1] < 0.8) return a; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l, 0]; };
    face.forEach((m, i) => {
      const r = pairs[i], q = pairs[i + 1], m0 = soft(m, face[i - 1]), m1 = soft(m, face[i + 1]);
      quad([[r[k], r[k + 1], z], [r[k], r[k + 1], -z], [q[k], q[k + 1], -z], [q[k], q[k + 1], z]], [m0, m0, m1, m1]);
    });
  }
  for (const i of [0, pairs.length - 1]) {
    const [ax, ay, bx, by] = pairs[i], [cx, cy] = pairs[i ? i - 1 : 1], l = Math.hypot(ax - cx, ay - cy) || 1, m = [(ax - cx) / l, (ay - cy) / l, 0];
    quad([[ax, ay, z], [bx, by, z], [bx, by, -z], [ax, ay, -z]], [m, m, m, m]);
  }
  return { p, n };
}
// The logo, from its own drawing (120 x 120), centred, one unit across, y up.
const at = (x: number, y: number): [number, number] => [(x - 60) / 120, (60 - y) / 120];
function bracket(flip: boolean): Pair[] {
  const out: Pair[] = [], f = (x: number, y: number) => (flip ? at(120 - x, 120 - y) : at(x, y));
  out.push([...f(46, 8), ...f(46, 24)] as Pair, [...f(92, 8), ...f(92, 24)] as Pair);
  for (let i = 1; i <= 8; i++) { const a = (-90 + (i * 90) / 8) * Math.PI / 180; out.push([...f(92 + 20 * Math.cos(a), 28 + 20 * Math.sin(a)), ...f(92 + 4 * Math.cos(a), 28 + 4 * Math.sin(a))] as Pair); }
  out.push([...f(112, 74), ...f(96, 74)] as Pair);
  return out;
}
const bar = (x: number, y: number, w: number, h: number): Pair[] => [[...at(x, y), ...at(x + w, y)] as Pair, [...at(x, y + h), ...at(x + w, y + h)] as Pair];

// Eight suppliers, eight ways of laying out an invoice. Then the three that stop, with what's wrong readable on the page.
const SUPPLIERS = ['Timber', 'Fixings', 'Electrical', 'Freight', 'Glass', 'Hire', 'Paint', 'Steel'];
export const STOPPED = 8; // art 8, 9 and 10, in the same order as `demo.stopped` in src/data/site.ts
// Where the ring goes on each: middle (across, up) then how wide and how tall.
const RINGS = [0.445, 0.585, 0.118, 0.036, 0.752, 0.268, 0.142, 0.044, 0.767, 0.664, 0.135, 0.036];
const W = 512, H = 724; // the size they're drawn at, before k
// Prints one after another on the same little canvas, and stops for each to be collected.
function* print(k: number): Generator<{ i: number; c: HTMLCanvasElement }> {
  const c = document.createElement('canvas');
  c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g = c.getContext('2d')!, navy = '#16212a', grey = '#4a5a65', slate = '#9fb4c2', mist = '#c9d4dc', line = '#dfe5e9';
  g.scale(c.width / W, c.height / H);
  const type = (s: string, x: number, y: number, size: number, weight = 400, fill = navy, align: CanvasTextAlign = 'left') => { g.font = `${weight} ${size}px Outfit, Arial, sans-serif`; g.fillStyle = fill; g.textAlign = align; g.fillText(s, x, y); };
  const box = (x: number, y: number, w: number, h: number, fill: string) => { g.fillStyle = fill; g.fillRect(x, y, w, h); };
  const blank = (fill = '#fdfefe') => box(0, 0, W, H, fill);
  const foot = (x = 44) => { for (let r = 0; r < 3; r++) box(x, H - 96 + r * 22, [210, 250, 160][r], 8, line); };
  const totals = ['', '$312.40', '$2,080.00', '$96.60', '$740.00', '$418.50', '$226.80', '$3,150.00'];
  for (const [i, s] of SUPPLIERS.entries()) {
    blank(i === 5 ? '#f4f6f4' : undefined);
    if (!i) {
      // The one on top of the pile in the opening. It's laid out like the page's own, so the swap from one to the other doesn't show.
      type('Example Timber', 32, 70, 32.5, 600); type('Invoice', 480, 70, 29.5, 400, grey, 'right'); box(32, 103, 448, 2, line);
      type('Number', 32, 162, 29.5, 400, grey); type('20418', 480, 162, 29.5, 600, navy, 'right'); type('Date', 32, 215, 29.5, 400, grey); type('12 March', 480, 215, 29.5, 600, navy, 'right');
      box(32, 450, 448, 2, line); [['Framing', '$444.00'], ['Decking', '$612.00'], ['Fixings', '$208.00']].forEach(([l, v], r) => { type(l, 32, 502 + r * 50, 29.5, 400, grey); type(v, 480, 502 + r * 50, 29.5, 400, navy, 'right'); }); box(32, 632, 448, 2, line);
      type('Total', 32, 680, 29.5, 400, grey); type('$1,264.00', 480, 680, 33, 600, navy, 'right');
      yield { i, c };
      continue;
    }
    const name = `Example ${s}`, right = i % 2 === 1;
    let top = 172;
    if (i === 2 || i === 6) { box(0, 0, W, 118, i === 2 ? navy : '#3d5566'); type(name, 44, 72, 38, 600, '#fff'); type('Invoice', W - 44, 72, 24, 400, mist, 'right'); top = 176; }
    else if (i === 4) { box(0, 0, 26, H, slate); type(name, 64, 88, 40, 300); type('Invoice', 64, 124, 22, 400, grey); top = 180; }
    else if (i === 7) { type('Invoice', W / 2, 74, 44, 300, navy, 'center'); type(name, W / 2, 112, 26, 600, navy, 'center'); box(44, 136, W - 88, 4, navy); top = 186; }
    else { box(right ? W - 104 : 44, 44, 60, 60, i === 1 ? '#3d5566' : mist); type(name, right ? 44 : 122, 84, 36, 600); box(44, 124, W - 88, 2, line); }
    const x = i === 4 ? 64 : 44;
    type('Number', x, top, 22, 400, grey); type(['', '8815', '0977', '55102', '3340', '0712', '6021', '1187'][i], W - 44, top, 22, 600, navy, 'right');
    type('Date', x, top + 36, 22, 400, grey); type(`${12 + (i % 3)} March`, W - 44, top + 36, 22, 600, navy, 'right');
    const rows = 3 + (i % 3), y0 = top + 100;
    if (i === 1 || i === 5) box(x, y0 - 30, W - 44 - x, 40, '#eef2f4');
    for (let r = 0; r < rows; r++) {
      const y = y0 + r * 44, wide = 120 + ((i * 53 + r * 71) % 130);
      box(x + 6, y - 12, wide, 12, r % 2 ? mist : slate); box(W - 44 - 74 - ((i * 31 + r * 17) % 30), y - 12, 74, 12, slate); box(x, y + 14, W - 44 - x, 1.5, line);
    }
    const ty = Math.min(y0 + rows * 44 + 40, H - 150);
    type('Total', x, ty, 26, 400, grey); type(totals[i], W - 44, ty, 32, 600, navy, 'right');
    foot(x);
    if (i === 3) { g.strokeStyle = 'rgba(61,85,102,.20)'; for (const [r, w] of [[78, 7], [70, 2]]) { g.lineWidth = w; g.beginPath(); g.arc(388, 560, r, 0.4, 6.1); g.stroke(); } } // somebody's coffee
    if (i === 5) { g.save(); g.translate(326, 660); g.rotate(-0.12); g.strokeStyle = g.fillStyle = 'rgba(61,85,102,.55)'; g.lineWidth = 4; g.strokeRect(-96, -34, 192, 62); g.font = '600 32px Outfit, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('Received', 0, 9); g.restore(); }
    if (i === 6) { g.strokeStyle = navy; g.lineWidth = 3; g.beginPath(); g.moveTo(60, 566); g.bezierCurveTo(90, 520, 110, 610, 140, 560); g.bezierCurveTo(160, 526, 176, 596, 204, 556); g.stroke(); } // a signature
    yield { i, c };
  }
  // The three that stop: number, order, lines, total. The sums are right, and match the queue further down the page.
  const stop: [string, string, string, string, [string, string, string][], string][] = [
    ['Example Fixings', '8820', '12 March', '4471', [['Brackets', '60 at $7.40', '$444.00'], ['Screws', '4 at $24.10', '$96.40'], ['Sealant', '8 at $8.50', '$68.00']], '$608.40'],
    ['Example Timber', '20418', '12 March', '4468', [['Framing', '', '$444.00'], ['Decking', '', '$612.00'], ['Fixings', '', '$208.00']], '$1,264.00'],
    ['Example Hire', '0719', '13 March', '', [['Digger', '1 day', '$340.00'], ['Delivery', '', '$78.50']], '$418.50'],
  ];
  for (const [n, [name, number, date, order, lines, total]] of stop.entries()) {
    blank();
    type(name, 44, 88, 38, 600); if (n === 0) box(W - 104, 48, 60, 60, '#3d5566'); if (n === 1) type('Invoice', W - 44, 88, 26, 400, grey, 'right'); if (n === 2) box(W - 104, 48, 60, 60, mist);
    box(44, 126, W - 88, 2, line);
    ([['Number', number], ['Date', date], ['Your order', order]] as const).forEach(([l, v], r) => { type(l, 44, 174 + r * 38, 24, 400, grey); if (v) type(v, W - 44, 174 + r * 38, 24, 600, navy, 'right'); else box(W - 44 - 150, 252, 150, 2, slate); });
    lines.forEach(([what, each, sum], r) => { const y = 308 + r * 50; type(what, 44, y, 24, 400); if (each) type(each, 226, y, 22, 400, grey, 'center'); type(sum, W - 44, y, 24, 400, navy, 'right'); box(44, y + 17, W - 88, 1.5, line); });
    type('Total', 44, 540, 28, 400, grey); type(total, W - 44, 540, 34, 600, navy, 'right');
    foot();
    yield { i: STOPPED + n, c };
  }
}

export class Paper {
  private gl: WebGL2RenderingContext;
  private sheets!: WebGLProgram; private solids!: WebGLProgram; private beam!: WebGLProgram; private none!: WebGLVertexArrayObject; private art!: WebGLTexture;
  private vao!: WebGLVertexArrayObject; private inst!: WebGLBuffer; private count = 0; private data = new Float32Array(0);
  private parts: { vao: WebGLVertexArrayObject; n: number; knot: boolean }[] = [];
  private u: Record<string, WebGLUniformLocation | null> = {};
  w = 0; h = 0;
  dead = false;
  wide = 0.7071; // how wide a sheet is for its height
  fine = 2; // most pixels drawn per CSS pixel; turned down if the machine can't keep up

  // Gets everything ready a little at a time, so nothing else on the page stutters. Throws if the browser can't do
  // it, so callers can keep their still version. `tallest` is how tall a sheet will get, in CSS pixels.
  static async make(canvas: HTMLCanvasElement, tallest: number) {
    const breath = (ms = 0) => new Promise<void>((go) => setTimeout(go, ms));
    await Promise.all([300, 400, 600].map((w) => document.fonts.load(`${w} 40px Outfit`)));
    const paper = new Paper(canvas);
    for (const step of paper.steps()) { await breath(); step(); }
    const k = Math.max(0.6, Math.min(1.25, (tallest * Math.min(window.devicePixelRatio || 1, 2) * 1.25) / H));
    await breath();
    const { gl } = paper;
    let started = false;
    for (const { i, c } of print(k)) {
      gl.bindTexture(gl.TEXTURE_2D, paper.art);
      if (!started) { gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(Math.max(c.width * 4, c.height * 3))) + 1, gl.RGBA8, c.width * 4, c.height * 3); started = true; }
      gl.texSubImage2D(gl.TEXTURE_2D, 0, (i % 4) * c.width, Math.floor(i / 4) * c.height, gl.RGBA, gl.UNSIGNED_BYTE, c);
      await breath();
    }
    gl.generateMipmap(gl.TEXTURE_2D);
    // Every question asked of the graphics chip waits for it to finish what it's doing, so they're all left until now.
    await breath(150);
    paper.link();
    await breath();
    paper.fit();
    await breath();
    // Draw one of everything, too faint to see. The first time is always the slow one.
    paper.draw([sheet({ h: 1, a: 0.01 })], { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, size: 1, knot: 1, glow: 0.02, a: 0.01 });
    await breath(100);
    if (gl.getError() || gl.isContextLost()) throw new Error('graphics');
    return paper;
  }
  private constructor(public canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) throw new Error('no webgl2');
    this.gl = gl;
    canvas.addEventListener('webglcontextlost', () => { this.dead = true; });
  }
  private *steps(): Generator<() => void> {
    const { gl } = this;
    const make = (v: string, f: string) => {
      const p = gl.createProgram()!;
      for (const [t, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
      gl.linkProgram(p);
      return p;
    };
    yield () => { this.sheets = make(SHEET_V, SHEET_F); };
    yield () => { this.solids = make(SOLID_V, SOLID_F); };
    yield () => { this.beam = make(BEAM_V, BEAM_F); };
    yield () => this.shapes();
  }
  private shapes() {
    const { gl } = this;
    this.none = gl.createVertexArray()!;
    // One sheet: a grid of little squares, so it can bend.
    const NX = 8, NY = 14, v: number[] = [];
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) v.push((x + a) / NX, (y + b) / NY);
    this.count = v.length / 2;
    this.vao = gl.createVertexArray()!; gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.inst = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, this.inst);
    [[1, 3, 0], [2, 3, 3], [3, 4, 6], [4, 4, 10], [5, 1, 14]].forEach(([loc, size, off]) => { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 60, off * 4); gl.vertexAttribDivisor(loc, 1); });
    for (const [pairs, knot, depth] of [[bracket(false), false, 0.13], [bracket(true), false, 0.13], [bar(40, 30, 14, 36), true, 0.11], [bar(54, 40, 36, 14), true, 0.11], [bar(66, 54, 14, 36), true, 0.11], [bar(30, 66, 36, 14), true, 0.11]] as [Pair[], boolean, number][]) {
      const s = solid(pairs, depth), vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
      [s.p, s.n].forEach((d, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0); });
      this.parts.push({ vao, n: s.p.length / 3, knot });
    }
    gl.bindVertexArray(null);
    gl.bindTexture(gl.TEXTURE_2D, this.art = gl.createTexture()!);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  private link() {
    const { gl } = this;
    for (const p of [this.sheets, this.solids, this.beam]) if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('shader');
    for (const n of ['view', 'gate', 'through', 'reach', 'art', 'rings', 'wide']) this.u[n] = gl.getUniformLocation(this.sheets, n);
    for (const n of ['view', 'at', 'spin', 'size', 'colour', 'glow']) this.u[`s_${n}`] = gl.getUniformLocation(this.solids, n);
    for (const n of ['view', 'at', 'spin', 'size', 'glow']) this.u[`b_${n}`] = gl.getUniformLocation(this.beam, n);
    gl.useProgram(this.sheets); gl.uniform4fv(this.u.rings, RINGS);
    // Keeps the print sharp on a sheet that's turned away.
    const af = gl.getExtension('EXT_texture_filter_anisotropic');
    if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }

  // Phones are short of memory, so hand it back when the scene is over.
  close() { this.dead = true; this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }

  fit() {
    const r = this.canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, this.fine);
    this.w = r.width; this.h = r.height;
    const W = Math.round(r.width * d), H = Math.round(r.height * d);
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
  }

  // Where a page element's middle is, in this canvas's own terms.
  spot(el: Element) {
    const c = this.canvas.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - c.left - c.width / 2, y: c.top + c.height / 2 - (r.top + r.height / 2), w: r.width, h: r.height };
  }

  draw(list: Sheet[], gate?: Gate) {
    const { gl, u } = this;
    if (this.dead) return;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const far = Math.max(this.w, this.h) * 1.55;
    if (gate && gate.a > 0.001) {
      gl.useProgram(this.solids);
      gl.uniform3f(u.s_view, this.w, this.h, far); gl.uniform3f(u.s_at, gate.x, gate.y, gate.z); gl.uniform3f(u.s_spin, gate.rx, gate.ry, gate.rz); gl.uniform1f(u.s_glow, gate.glow);
      for (const p of this.parts) {
        if (p.knot && gate.knot < 0.01) continue;
        gl.uniform1f(u.s_size, gate.size * (p.knot ? gate.knot : 1));
        if (p.knot) gl.uniform4f(u.s_colour, 0.882, 0.471, 0.184, gate.a); else gl.uniform4f(u.s_colour, 0.95, 0.96, 0.965, gate.a);
        gl.bindVertexArray(p.vao); gl.drawArrays(gl.TRIANGLES, 0, p.n);
      }
    }
    const live = list.filter((s) => s.a > 0.004).sort((a, b) => a.z - b.z);
    if (this.data.length < live.length * 15) this.data = new Float32Array(live.length * 15);
    live.forEach((s, i) => this.data.set([s.x, s.y, s.z, s.rx, s.ry, s.rz, s.h, s.bend, s.dir, s.ring, s.art, s.hot, s.tick, s.dim, s.a], i * 15));
    gl.useProgram(this.sheets);
    gl.uniform3f(u.view, this.w, this.h, far); gl.uniform1f(u.wide, this.wide);
    if (gate) {
      gl.uniform4f(u.gate, gate.x, gate.y, gate.z, gate.glow); gl.uniform1f(u.reach, gate.size);
      const sy = Math.sin(gate.ry), cy = Math.cos(gate.ry), sx = Math.sin(gate.rx), cx = Math.cos(gate.rx);
      gl.uniform3f(u.through, sy * cx, -sx, cy * cx);
    } else { gl.uniform4f(u.gate, 0, 0, 0, 0); gl.uniform1f(u.reach, 1); gl.uniform3f(u.through, 1, 0, 0); }
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, this.data.subarray(0, live.length * 15), gl.DYNAMIC_DRAW);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, this.count, live.length);
    if (gate && gate.glow > 0.01) {
      gl.useProgram(this.beam); gl.depthMask(false);
      gl.uniform3f(u.b_view, this.w, this.h, far); gl.uniform3f(u.b_at, gate.x, gate.y, gate.z); gl.uniform3f(u.b_spin, gate.rx, gate.ry, gate.rz); gl.uniform1f(u.b_size, gate.size); gl.uniform1f(u.b_glow, gate.glow * gate.a);
      gl.bindVertexArray(this.none); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
    }
    gl.bindVertexArray(null);
  }
}

// Helpers for moving things about.
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const out = (x: number) => 1 - Math.pow(1 - x, 3);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const blend = (a: Sheet, b: Sheet, t: number): Sheet => {
  const o = { ...b } as unknown as Record<string, number>, p = a as unknown as Record<string, number>, q = b as unknown as Record<string, number>;
  for (const k of ['x', 'y', 'z', 'rx', 'ry', 'rz', 'h', 'bend', 'dir', 'hot', 'tick', 'ring', 'dim', 'a']) o[k] = mix(p[k], q[k], t);
  return o as unknown as Sheet;
};
// The same "random" number every time for the same sheet, so the scene can run backwards too.
export const dice = (i: number, n = 0) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
