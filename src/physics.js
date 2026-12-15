/* Three-cushion billiards physics. SI units. x right, y up, z up from the cloth.
   Ball state: position, velocity, angular velocity (wx, wy, wz) and an orientation matrix for drawing. */
const Physics = (() => {
  const C = {
    L: 2.84, W: 1.42,            // playing surface, nose to nose (m)
    R: 0.03075, m: 0.21, g: 9.81,
    muS: 0.2,                    // ball on cloth, sliding
    muR: 0.010,                  // ball on cloth, rolling resistance
    alphaZ: 10,                  // decay of side spin about the vertical axis (rad/s^2)
    muB: 0.06, eB: 0.93,         // ball to ball friction and restitution
    muC: 0.2,                    // ball to cushion friction
    cushionSin: 0.27,            // height of cushion contact above ball centre, as a fraction of R
    cueMass: 0.5, eTip: 0.75,    // cue and tip
    squirt: 0.035                // cue ball deflection (rad) per unit of side offset in radii
  };
  const I = () => 0.4 * C.m * C.R * C.R;

  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  function makeBall(x, y) {
    return { x, y, vx: 0, vy: 0, wx: 0, wy: 0, wz: 0, rot: [1, 0, 0, 0, 1, 0, 0, 0, 1] };
  }
  function create(pos) {
    return { balls: pos.map(p => makeBall(p[0], p[1])), t: 0, events: [] };
  }

  /* Effective cushion restitution drops with impact speed. */
  function cushionE(vn) { return Math.min(0.8, Math.max(0.45, 0.81 - 0.05 * vn)); }

  function advance(b, dt) {
    const R = C.R;
    const ux = b.vx - R * b.wy, uy = b.vy + R * b.wx;
    const um = Math.hypot(ux, uy);
    if (um > 1e-4) {
      const lim = 3.5 * C.muS * C.g * dt;
      if (um <= lim) {                       // sliding ends inside this step
        b.vx -= ux / 3.5; b.vy -= uy / 3.5;
        b.wx -= 5 * uy / (7 * R); b.wy += 5 * ux / (7 * R);
      } else {
        const ax = ux / um, ay = uy / um, a = C.muS * C.g * dt;
        b.vx -= a * ax; b.vy -= a * ay;
        b.wx -= 2.5 * a * ay / R; b.wy += 2.5 * a * ax / R;
      }
    } else {                                  // rolling
      const s = Math.hypot(b.vx, b.vy), d = C.muR * C.g * dt;
      if (s <= d) { b.vx = b.vy = 0; b.wx = b.wy = 0; }
      else { const k = (s - d) / s; b.vx *= k; b.vy *= k; b.wy = b.vx / R; b.wx = -b.vy / R; }
    }
    if (b.wz !== 0) {
      const d = C.alphaZ * dt;
      if (Math.abs(b.wz) <= d) b.wz = 0; else b.wz -= Math.sign(b.wz) * d;
    }
    b.x += b.vx * dt; b.y += b.vy * dt;
  }

  /* Impulse from a cushion whose inward normal is (nx, ny). Returns true if an impact happened. */
  function cushion(b, nx, ny) {
    const R = C.R, m = C.m;
    const vin = b.vx * nx + b.vy * ny;
    if (vin >= 0) return false;
    const sn = C.cushionSin, cs = Math.sqrt(1 - sn * sn);
    const n = [cs * nx, cs * ny, -sn];                 // contact normal, pointing slightly down
    const r = [-R * n[0], -R * n[1], -R * n[2]];
    const w = [b.wx, b.wy, b.wz];
    const wr = cross(w, r);
    const vc = [b.vx + wr[0], b.vy + wr[1], wr[2]];
    const vn = dot(vc, n);
    if (vn >= 0) return false;
    const eEff = cushionE(-vin);
    const e = (1 + eEff) / (cs * cs) - 1;              // the table absorbs the downward part
    const Jn = -(1 + e) * vn * m;
    const vt = [vc[0] - vn * n[0], vc[1] - vn * n[1], vc[2] - vn * n[2]];
    const vtm = Math.hypot(vt[0], vt[1], vt[2]);
    const P = [Jn * n[0], Jn * n[1], Jn * n[2]];
    if (vtm > 1e-9) {
      const Jt = Math.min(C.muC * Jn, m * vtm / 3.5);
      P[0] -= Jt * vt[0] / vtm; P[1] -= Jt * vt[1] / vtm; P[2] -= Jt * vt[2] / vtm;
    }
    b.vx += P[0] / m; b.vy += P[1] / m;
    const dw = cross(r, P), Iv = I();
    b.wx += dw[0] / Iv; b.wy += dw[1] / Iv; b.wz += dw[2] / Iv;
    return true;
  }

  function collide(a, b) {
    const R = C.R, m = C.m;
    const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
    if (d2 >= 4 * R * R) return false;
    const d = Math.sqrt(d2) || 1e-9;
    const nx = dx / d, ny = dy / d;
    const over = 2 * R - d;
    a.x -= nx * over / 2; a.y -= ny * over / 2; b.x += nx * over / 2; b.y += ny * over / 2;
    const n = [nx, ny, 0], rA = [R * nx, R * ny, 0], rB = [-R * nx, -R * ny, 0];
    const wa = cross([a.wx, a.wy, a.wz], rA), wb = cross([b.wx, b.wy, b.wz], rB);
    const vr = [a.vx + wa[0] - b.vx - wb[0], a.vy + wa[1] - b.vy - wb[1], wa[2] - wb[2]];
    const vn = dot(vr, n);
    if (vn <= 0) return false;
    const Pn = (1 + C.eB) * vn * m / 2;
    const vt = [vr[0] - vn * nx, vr[1] - vn * ny, vr[2]];
    const vtm = Math.hypot(vt[0], vt[1], vt[2]);
    const P = [-Pn * nx, -Pn * ny, 0];                 // impulse on ball a
    if (vtm > 1e-9) {
      const Jt = Math.min(C.muB * Pn, m * vtm / 7);
      P[0] -= Jt * vt[0] / vtm; P[1] -= Jt * vt[1] / vtm; P[2] -= Jt * vt[2] / vtm;
    }
    const Iv = I();
    a.vx += P[0] / m; a.vy += P[1] / m; b.vx -= P[0] / m; b.vy -= P[1] / m;
    const dA = cross(rA, P), dB = cross(rB, [-P[0], -P[1], -P[2]]);
    a.wx += dA[0] / Iv; a.wy += dA[1] / Iv; a.wz += dA[2] / Iv;
    b.wx += dB[0] / Iv; b.wy += dB[1] / Iv; b.wz += dB[2] / Iv;
    return true;
  }

  const WALLS = [
    { id: 'left', nx: 1, ny: 0 }, { id: 'right', nx: -1, ny: 0 },
    { id: 'bottom', nx: 0, ny: 1 }, { id: 'top', nx: 0, ny: -1 }
  ];

  function step(w, dt) {
    const { L, W, R } = C;
    const bs = w.balls;
    for (let i = 0; i < bs.length; i++) advance(bs[i], dt);
    for (let i = 0; i < bs.length; i++) {
      const b = bs[i];
      for (const wl of WALLS) {
        const hit = (wl.id === 'left' && b.x < R) || (wl.id === 'right' && b.x > L - R) ||
                    (wl.id === 'bottom' && b.y < R) || (wl.id === 'top' && b.y > W - R);
        if (!hit) continue;
        const spd = Math.hypot(b.vx, b.vy);
        const x0 = b.x, y0 = b.y;
        if (wl.nx) b.x = wl.id === 'left' ? R : L - R;
        if (wl.ny) b.y = wl.id === 'bottom' ? R : W - R;
        if (cushion(b, wl.nx, wl.ny)) w.events.push({ type: 'cushion', ball: i, wall: wl.id, x: b.x, y: b.y, t: w.t, speed: spd });
      }
    }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      if (collide(bs[i], bs[j])) w.events.push({ type: 'ball', a: i, b: j, t: w.t, x: (bs[i].x + bs[j].x) / 2, y: (bs[i].y + bs[j].y) / 2 });
    }
    w.t += dt;
  }

  function moving(b) {
    return Math.abs(b.vx) > 1e-4 || Math.abs(b.vy) > 1e-4 || Math.abs(b.wz) > 1e-3 || Math.abs(b.wx) + Math.abs(b.wy) > 1e-3;
  }
  function anyMoving(w) { return w.balls.some(moving); }

  /* Rotate a ball's orientation matrix by angular velocity w over dt, for drawing the markers. */
  function spinRot(b, dt) {
    const wx = b.wx, wy = b.wy, wz = b.wz, mag = Math.hypot(wx, wy, wz);
    if (mag < 1e-6) return;
    const th = mag * dt, ax = wx / mag, ay = wy / mag, az = wz / mag;
    const c = Math.cos(th), s = Math.sin(th), t = 1 - c;
    const Rm = [t * ax * ax + c, t * ax * ay - s * az, t * ax * az + s * ay,
                t * ax * ay + s * az, t * ay * ay + c, t * ay * az - s * ax,
                t * ax * az - s * ay, t * ay * az + s * ax, t * az * az + c];
    const M = b.rot, N = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      N[i * 3 + j] = Rm[i * 3] * M[j] + Rm[i * 3 + 1] * M[3 + j] + Rm[i * 3 + 2] * M[6 + j];
    b.rot = N;
  }

  /* Ball speed of a centred hit for a given cue speed. */
  function centredSpeed(V) { return (1 + C.eTip) * V / (1 / C.m + 1 / C.cueMass) / C.m; }
  function cueSpeedFor(ballSpeed) { return ballSpeed * (1 / C.m + 1 / C.cueMass) * C.m / (1 + C.eTip); }

  /* Strike a ball. angle: aim direction (rad). V: cue speed (m/s). a: offset to the right, b: offset up, both in metres. */
  function strike(ball, angle, V, a, b, useSquirt) {
    const R = C.R, m = C.m;
    const q = (a * a + b * b) / (R * R);
    const P = (1 + C.eTip) * V / ((1 + 2.5 * q) / m + 1 / C.cueMass);
    let ang = angle;
    if (useSquirt) ang += C.squirt * (a / R);           // ball squirts away from the side struck
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const Iv = I();
    ball.vx = P / m * dx; ball.vy = P / m * dy;
    ball.wz = P * a / Iv;
    ball.wx = P * b / Iv * (-dy);
    ball.wy = P * b / Iv * dx;
    return P / m;
  }

  /* Run until everything stops. Returns elapsed simulated time. */
  function settle(w, maxT = 60, dt = 0.0005) {
    const t0 = w.t;
    while (anyMoving(w) && w.t - t0 < maxT) step(w, dt);
    return w.t - t0;
  }

  return { C, create, step, anyMoving, moving, spinRot, strike, settle, centredSpeed, cueSpeedFor, makeBall };
})();
if (typeof module !== 'undefined') module.exports = Physics;
