const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, 'icons');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

function encodePNG(w, h, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const stride = w * 4;
  const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = v => Math.max(0, Math.min(1, v));
const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };

function drawIcon(size, opts) {
  const s = size;
  const px = Buffer.alloc(s * s * 4);
  const cx = s / 2, cy = s / 2;
  const scale = opts.scale || 1;
  const ringR = s * 0.295 * scale;
  const ringW = s * 0.082 * scale;
  const corner = opts.maskable ? 0 : s * 0.225;
  const grad = opts.grad !== false;

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const i = (y * s + x) * 4;
      let r = 7, g = 9, b = 13, a = 255;

      if (grad) {
        const t = clamp01((x / s) * 0.55 + (y / s) * 0.75);
        r = lerp(20, 6, t);
        g = lerp(30, 9, t);
        b = lerp(48, 14, t);
      }

      const dx = (x - cx) / (s * 0.46);
      const dy = (y - cy) / (s * 0.46);
      const glow = Math.exp(-(dx * dx + dy * dy) * 1.5);
      r = Math.min(255, r + glow * 26);
      g = Math.min(255, g + glow * 42);
      b = Math.min(255, b + glow * 34);

      if (!opts.maskable) {
        const qx = Math.abs(x - cx) - (s / 2 - corner);
        const qy = Math.abs(y - cy) - (s / 2 - corner);
        const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
        const dist = Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - corner;
        const aa = s * 0.012 + 0.5;
        const alpha = 1 - smooth(-aa, aa, dist);
        a = Math.round(255 * alpha);
      }

      const d = Math.hypot(x - cx, y - cy);
      const ring = Math.abs(d - ringR);
      const halfW = ringW / 2;
      const ringAlpha = (1 - smooth(halfW - s * 0.006, halfW + s * 0.006, ring)) * (opts.maskable ? 1 : a / 255);

      const ang = Math.atan2(y - cy, x - cx);
      const arcStart = -Math.PI / 2;
      const norm = ((ang - arcStart) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const arcFrac = opts.arc == null ? 0.72 : opts.arc;
      const inArc = norm <= arcFrac * Math.PI * 2 + 1e-6;
      const cover = inArc ? 1 : 0.16;

      if (ringAlpha > 0.001) {
        const tr = 110, tg = 231, tb = 168;
        r = lerp(r, tr, ringAlpha * cover);
        g = lerp(g, tg, ringAlpha * cover);
        b = lerp(b, tb, ringAlpha * cover);
        const dimRing = ringAlpha * (1 - cover) * 0.5;
        r = lerp(r, 120, dimRing);
        g = lerp(g, 130, dimRing);
        b = lerp(b, 145, dimRing);
      }

      if (opts.spark) {
        const sx = cx + Math.cos(arcStart + arcFrac * Math.PI * 2) * ringR;
        const sy = cy + Math.sin(arcStart + arcFrac * Math.PI * 2) * ringR;
        const dd = Math.hypot(x - sx, y - sy) / (ringW * 0.62);
        const sp = Math.exp(-dd * dd * 1.6);
        if (sp > 0.002) {
          r = lerp(r, 200, sp);
          g = lerp(g, 255, sp);
          b = lerp(b, 225, sp);
        }
      }

      const barW = s * 0.055 * scale;
      const bars = [
        { x: cx - s * 0.075 * scale, h: 0.20 },
        { x: cx, h: 0.30 },
        { x: cx + s * 0.075 * scale, h: 0.245 }
      ];
      for (const bar of bars) {
        const bh = s * bar.h * scale;
        const bx = Math.abs(x - bar.x);
        const by = Math.abs(y - (cy + s * 0.055 * scale - bh / 2 + s * 0.0));
        if (bx <= barW / 2 && by <= bh / 2) {
          const ea = (1 - smooth(barW / 2 - 1, barW / 2 + 1, bx)) * (1 - smooth(bh / 2 - 1, bh / 2 + 1, by));
          r = lerp(r, 110, ea);
          g = lerp(g, 231, ea);
          b = lerp(b, 168, ea);
        }
      }

      px[i] = r < 0 ? 0 : r > 255 ? 255 : Math.round(r);
      px[i + 1] = g < 0 ? 0 : g > 255 ? 255 : Math.round(g);
      px[i + 2] = b < 0 ? 0 : b > 255 ? 255 : Math.round(b);
      px[i + 3] = a;
    }
  }
  return encodePNG(s, s, px);
}

const jobs = [
  ['icon-192.png', 192, {}],
  ['icon-512.png', 512, {}],
  ['icon-maskable-512.png', 512, { maskable: true, scale: 0.78 }],
  ['apple-touch-icon.png', 180, { grad: true, spark: true, arc: 0.74 }]
];

for (const [name, size, opts] of jobs) {
  const png = drawIcon(size, opts);
  fs.writeFileSync(path.join(OUT, name), png);
  console.log(name, png.length + ' bytes');
}
