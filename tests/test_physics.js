const P = require('../src/physics.js');
const { C } = P;
const deg = r => (r * 180 / Math.PI).toFixed(2);
const out = [];
const log = (...a) => out.push(a.join(' '));

// 1. Roll-out distance on open cloth (no cushion in the way): 1.2 m/s along the long axis from x=0.2
{
  const w = P.create([[0.2, 0.71]]);
  P.strike(w.balls[0], 0, P.cueSpeedFor(1.2), 0, 0, false);
  P.settle(w);
  log('1. centred 1.2 m/s, stopped at x =', w.balls[0].x.toFixed(3), 'cushion hits', w.events.filter(e => e.type === 'cushion').length);
  const slideDist = 0; // reference: rolling decel = muR*g = ' + (C.muR*C.g)
  log('   expected rolling stop distance ~', (1.2 * 1.2 * (1 / (2 * C.muR * C.g))).toFixed(2), 'm (before slide loss)');
}

// 2. Energy sanity: cushion loses energy, never gains. Ball at 3 m/s straight into the left cushion.
{
  const w = P.create([[0.5, 0.71]]);
  const b = w.balls[0];
  b.vx = -3; b.wy = b.vx / C.R;  // already rolling
  let vOut = null;
  for (let i = 0; i < 4000 && vOut === null; i++) { P.step(w, 0.0005); if (w.events.length && b.vx > 0) vOut = b.vx; }
  log('2. straight rebound: in 3.00 -> out', vOut.toFixed(3), 'm/s (ratio', (vOut / 3).toFixed(3) + ')');
}

// 3. Natural-english reflection at 45 degrees; rail then angle in vs out
function reflect(spinWz, V = 3, ang = Math.PI * 0.75) {
  // ball heads up-left at 135 deg from the table middle to the left cushion
  const w = P.create([[0.9, 0.5]]);
  const b = w.balls[0];
  const a = spinWz; // side offset in metres
  P.strike(b, ang, P.cueSpeedFor(V), a, 0, false);
  let before = null;
  for (let i = 0; i < 40000; i++) {
    P.step(w, 0.0005);
    if (w.events.length) break;
    before = [b.vx, b.vy];
  }
  const after = [b.vx, b.vy];
  const inAng = Math.atan2(Math.abs(before[1]), Math.abs(before[0]));
  const outAng = Math.atan2(Math.abs(after[1]), Math.abs(after[0]));
  return { inAng, outAng, vin: Math.hypot(...before), vout: Math.hypot(...after), wz: b.wz };
}
{
  const n = reflect(0);
  log('3a. no english: in', deg(n.inAng), 'deg out', deg(n.outAng), 'deg, speed', n.vin.toFixed(2), '->', n.vout.toFixed(2), 'spin after', n.wz.toFixed(1));
  const l = reflect(-0.5 * C.R), r = reflect(0.5 * C.R);
  log('3b. left english  (max): out', deg(l.outAng), 'deg, speed out', l.vout.toFixed(2));
  log('3c. right english (max): out', deg(r.outAng), 'deg, speed out', r.vout.toFixed(2));
}

// 4. Follow and draw on a straight-on shot at a stationary ball
function followDraw(b_off) {
  const w = P.create([[0.5, 0.71], [0.9, 0.71]]);
  P.strike(w.balls[0], 0, P.cueSpeedFor(2.5), 0, b_off * C.R, false);
  let hit = false, afterX = null;
  for (let i = 0; i < 40000; i++) {
    P.step(w, 0.0005);
    if (w.events.some(e => e.type === 'ball')) hit = true;
    if (hit && w.t > w.events.find(e => e.type === 'ball').t + 0.4) { afterX = w.balls[0].vx; break; }
  }
  return { vx: afterX, cue: w.balls[0].x, obj: w.balls[1].vx };
}
{
  const d = followDraw(-0.4), c = followDraw(0), f = followDraw(0.4);
  log('4. 0.4 draw: cue ball velocity 0.4 s after contact =', d.vx.toFixed(3), '(negative = rolled back)');
  log('   centre:                                       =', c.vx.toFixed(3), '(should be near 0)');
  log('   0.4 follow:                                   =', f.vx.toFixed(3), '(positive = follows through)');
}

// 5. Thin cut: how far the object ball is thrown off the contact line vs a frictionless line
{
  const w = P.create([[0.5, 0.71], [1.2, 0.71 + 0.0307]]); // cut roughly half-ball
  P.strike(w.balls[0], 0, P.cueSpeedFor(1.5), 0, 0, false);
  for (let i = 0; i < 40000; i++) { P.step(w, 0.0005); if (w.events.some(e => e.type === 'ball')) break; }
  for (let i = 0; i < 200; i++) P.step(w, 0.0005);
  const o = w.balls[1], c = w.balls[0];
  log('5. half-ball cut: object ball direction', deg(Math.atan2(o.vy, o.vx)), 'deg; cue ball direction', deg(Math.atan2(c.vy, c.vx)), 'deg; angle between', deg(Math.abs(Math.atan2(o.vy, o.vx) - Math.atan2(c.vy, c.vx))), '(about 90 expected)');
}

// 6. Whole-shot sanity: hard shot across the table, count cushions, total time
{
  const w = P.create([[0.7, 0.4], [2.0, 1.0], [1.4, 0.2]]);
  P.strike(w.balls[0], 0.9, P.cueSpeedFor(4.5), 0, 0, false);
  const t = P.settle(w);
  log('6. 4.5 m/s centred shot: runs for', t.toFixed(1), 's, cushion hits', w.events.filter(e => e.type === 'cushion' && e.ball === 0).length, ', all stopped:', !P.anyMoving(w));
}

// 7. Conservation check: total kinetic energy should never rise across a cushion or ball hit
{
  const w = P.create([[0.7, 0.4], [2.0, 1.0], [1.4, 0.2]]);
  P.strike(w.balls[0], 0.9, P.cueSpeedFor(5), 0.01, 0.01, false);
  const E = () => w.balls.reduce((s, b) => s + 0.5 * C.m * (b.vx * b.vx + b.vy * b.vy) + 0.5 * 0.4 * C.m * C.R * C.R * (b.wx * b.wx + b.wy * b.wy + b.wz * b.wz), 0);
  let prev = E(), worst = 0;
  for (let i = 0; i < 60000 && P.anyMoving(w); i++) { P.step(w, 0.0005); const e = E(); worst = Math.max(worst, e - prev); prev = e; }
  log('7. largest single-step energy GAIN:', worst.toExponential(2), 'J (should be ~0)');
}
console.log(out.join('\n'));
