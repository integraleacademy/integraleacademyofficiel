/**
 * Render one of the films described in src/data/training-film-stories.json.
 * Example: node scripts/render-training-film.cjs bts-gpme portrait
 * Authoring uses @napi-rs/canvas, ffmpeg and the Manrope 550/700/800 and
 * Instrument Serif Italic TTFs in FILM_FONTS. The VTC film contains the approved 30-second stereo mix of Upbeat Funky Groove by AlexGuz.
 * FILM_AUDIO and FILM_AUDIO_CREDIT can override it for a different production. Pass an optional fourth argument `poster`
 * to generate only the cover and review frames (FILM_REVIEW_DIR).
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { createCanvas, GlobalFonts, loadImage, Path2D } = require('@napi-rs/canvas');
const sharp = require('sharp');
const { contacts, films } = require('../src/data/training-film-stories.json');

const [key, format, mode] = process.argv.slice(2);
const story = films[key];
if (!story || !['paysage', 'portrait'].includes(format)) throw new Error('Provide a film ID and paysage or portrait.');
const publicDir = path.resolve(__dirname, '../public');
const dest = path.join(publicDir, 'videos', key);
const mobile = format === 'portrait';
const wide = !mobile;
const W = mobile ? 1080 : 1600;
const H = mobile ? 1350 : 900;
const scale = mobile ? 1 : .8;
const framesPerSecond = 30;
const duration = 30;
const starts = [0, 4.32, 9.12, 13.92, 18.72, 23.52];
const bts = key.startsWith('bts-');
const contact = bts ? contacts.bts : contacts.centre;
const gold = '#f1ca83';
const ink = '#132a40';
const white = '#fffbf3';
const bodyDark = '#d9e3ea';
const bodyLight = '#384e5e';
const oat = '#8b5e22';
const upper = story.series ?? (bts ? 'APRÈS LE BAC' : 'PUGET-SUR-ARGENS');
const fontDir = process.env.FILM_FONTS;
if (!fontDir) throw new Error('Set FILM_FONTS to the font directory.');
for (const n of [550, 700, 800]) GlobalFonts.registerFromPath(path.join(fontDir, `Manrope-${n}.ttf`), `Manrope${n}`);
GlobalFonts.registerFromPath(path.join(fontDir, 'InstrumentSerif-Italic.ttf'), 'Instrument');

function paint(ctx, callback) { ctx.save(); callback(); ctx.restore(); }
function round(ctx, x, y, w, h, r, color) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
}
function rule(ctx, x1, y1, x2, y2, color, weight) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = color; ctx.lineWidth = weight; ctx.lineCap = 'round'; ctx.stroke();
}
function setType(ctx, size, face, tracking) {
  ctx.font = `${face === 'Instrument' ? 'italic ' : ''}${size}px ${face}`;
  ctx.letterSpacing = `${size * tracking}px`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function type(ctx, str, x, y, size, maxWidth, color, face = 'Manrope800', tracking = -.035) {
  setType(ctx, size, face, tracking);
  const width = ctx.measureText(str).width;
  if (width > maxWidth) setType(ctx, size * maxWidth / width, face, tracking);
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function wrap(ctx, str, size, face, maxWidth, tracking) {
  setType(ctx, size, face, tracking);
  const lines = [];
  for (const word of str.split(' ')) {
    const last = lines.length - 1;
    if (last < 0 || ctx.measureText(`${lines[last]} ${word}`).width > maxWidth) lines.push(word);
    else lines[last] += ` ${word}`;
  }
  return lines;
}
function label(ctx, str, x, y, dark) {
  rule(ctx, x, y - 9, x + 34, y - 9, dark ? gold : oat, 3);
  type(ctx, str, x + 49, y, 24, 560, dark ? '#f0d9af' : '#705222', 'Manrope700', .072);
}
function heading(ctx, scene, x, y, maxWidth, dark) {
  const normal = mobile ? 102 : 97;
  const italic = mobile ? 128 : 117;
  type(ctx, scene.lead, x, y, normal, maxWidth, dark ? white : ink);
  type(ctx, scene.accent, x, y + (mobile ? 127 : 122), italic, maxWidth, dark ? gold : oat, 'Instrument', -.02);
  const noteSize = mobile ? 42 : 38;
  const lines = wrap(ctx, scene.note, noteSize, 'Manrope550', maxWidth, -.017);
  lines.forEach((value, i) => type(ctx, value, x + 2, y + (mobile ? 204 : 212) + i * (mobile ? 51 : 48), noteSize, maxWidth, dark ? bodyDark : bodyLight, 'Manrope550', -.017));
}
function background(ctx, dark) {
  const grad = ctx.createLinearGradient(0, H * .8, W, 0);
  const colors = dark ? ['#0c1b2e', '#142d43', '#25475b'] : ['#fbf8f2', '#f7f1e4', '#eee3cc'];
  colors.forEach((color, i) => grad.addColorStop(i / 2, color));
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  if (!dark) return;
  // Fine arcs echo the circular mark in the school logo, behind the artwork.
  paint(ctx, () => {
    ctx.strokeStyle = '#d1b78519'; ctx.lineWidth = 2;
    for (const r of [244, 346, 508, 684]) {
      ctx.beginPath(); ctx.ellipse(W * .91, H * .85, r * 1.32, r, -.42, 0, Math.PI * 2); ctx.stroke();
    }
  });
}
function imageWindow(index) {
  if (index === 5) return null;
  const framed = index === 2 || index === 4;
  const shape = new Path2D();
  if (framed) {
    const box = wide ? [720, 155, 810, 565] : [58, 191, 964, 603];
    shape.roundRect(...box, 26); return { box, shape };
  }
  if (wide) {
    const x = index === 0 ? 732 : 748;
    shape.moveTo(x + 54, -3); shape.bezierCurveTo(x + 78, 290, x - 65, 633, x - 71, H + 3);
    shape.lineTo(W + 3, H + 3); shape.lineTo(W + 3, -3); shape.closePath();
    return { box: [x - 72, 0, W - x + 74, H], shape };
  }
  const y = index === 0 ? 612 : 592;
  shape.moveTo(-2, y + 34); shape.bezierCurveTo(368, y + 61, 668, y - 26, W + 2, y - 48);
  shape.lineTo(W + 2, H + 3); shape.lineTo(-2, H + 3); shape.closePath();
  return { box: [0, y - 50, W, H - y + 51], shape };
}
function intro(ctx) {
  const x = mobile ? 68 : 70;
  if (wide) label(ctx, upper, x, 248, true);
  else type(ctx, upper, 580, 112, 23, 420, '#f1dfbd', 'Manrope700', .065);
  type(ctx, story.label, x, mobile ? 308 : 393, mobile ? 135 : 119, mobile ? 937 : 620, white);
  const max = mobile ? 944 : 594;
  const size = mobile ? 86 : 80;
  const lines = wrap(ctx, story.fullName, size, 'Instrument', max, -.018);
  lines.forEach((s, i) => type(ctx, s, x + 3, (mobile ? 417 : 505) + i * (mobile ? 79 : 79), size, max, gold, 'Instrument', -.018));
}
function sceneText(ctx, index) {
  const framed = index % 2 === 0;
  const dark = index === 2;
  const x = mobile ? 66 : 68;
  if (mobile && !framed) {
    type(ctx, story.label.toUpperCase(), 671, 112, 27, 325, '#68512f', 'Manrope700', .05);
    heading(ctx, story.scenes[index - 1], x, 276, 950, dark);
  } else {
    if (wide) label(ctx, story.label, x, 243, dark);
    else type(ctx, story.label, 686, 112, 27, 310, dark ? gold : oat, 'Manrope700', .05);
    heading(ctx, story.scenes[index - 1], x, wide ? 391 : 933, wide ? (framed ? 594 : 625) : 949, dark);
  }
}
const handset = new Path2D('M6.8 2.4c-.4-.8-1.5-1-2.2-.5L2.6 3.4c-.9.7-1.2 1.9-.9 3.2 1.4 7.5 8.2 14.2 15.7 15.7 1.3.3 2.6-.1 3.2-.9l1.5-1.9c.7-.9.2-2-.6-2.4l-3.9-1.9c-.7-.4-1.3-.3-1.8.3l-1.7 1.5c-3-1.3-5.3-3.5-6.7-6.6l1.3-1.6c.5-.6.7-1.3.3-2z');
function closing(ctx) {
  const x = mobile ? 77 : 76;
  if (!bts && !story.series) type(ctx, 'PUGET-SUR-ARGENS', mobile ? 586 : 1180, 111, 23, mobile ? 427 : 347, gold, 'Manrope700', .06);
  type(ctx, story.invitation[0], x, mobile ? 446 : 410, mobile ? 110 : 104, mobile ? 925 : 681, white);
  type(ctx, story.invitation[1], x, mobile ? 607 : 552, mobile ? 139 : 120, mobile ? 921 : 700, gold, 'Instrument', -.015);
  const cx = mobile ? 82 : 871, labelY = mobile ? 864 : 389;
  paint(ctx, () => { ctx.translate(cx, labelY - 28); ctx.scale(1.43, 1.43); ctx.fillStyle = gold; ctx.fill(handset); });
  type(ctx, contact.caption, cx + 54, labelY, mobile ? 44 : 39, mobile ? 870 : 594, '#e8e3d8', 'Manrope700', -.015);
  type(ctx, contact.phone, cx, mobile ? 1023 : 542, mobile ? 107 : 91, mobile ? 922 : 655, gold, 'Manrope800', -.01);
}
function plate(index) {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  background(ctx, index === 0 || index === 2 || index === 5);
  const aperture = imageWindow(index);
  if (aperture) {
    ctx.lineWidth = 5; ctx.strokeStyle = index === 2 || index === 0 ? '#d9bb82' : '#c1a06e'; ctx.stroke(aperture.shape);
    paint(ctx, () => { ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = '#000'; ctx.fill(aperture.shape); });
  }
  if (index === 0) intro(ctx);
  else if (index === 5) closing(ctx);
  else sceneText(ctx, index);
  return { canvas, box: aperture?.box };
}
function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
function makeShot(plate, image) {
  if (!image) return (ctx) => ctx.drawImage(plate.canvas, 0, 0, W, H);
  const [x, y, w, h] = plate.box;
  const factor = Math.max(w / image.width, h / image.height);
  const cropW = w / factor, cropH = h / factor;
  // Images are optically centred on the activity. Motion is confined to the image window.
  return (ctx, t) => {
    const u = smooth(t / 4.8), z = 1 + .044 * u;
    const sw = cropW / z, sh = cropH / z;
    ctx.drawImage(image, (image.width - sw) * (.5 + .025 * u), (image.height - sh) * .43, sw, sh, x - 1, y - 1, w + 2, h + 2);
    ctx.drawImage(plate.canvas, 0, 0, W, H);
  };
}
async function main() {
  fs.mkdirSync(dest, { recursive: true });
  const imagePaths = [story.heroImage, ...story.scenes.map(s => s.image)];
  const images = await Promise.all(imagePaths.map(file => loadImage(path.join(publicDir, 'images', file))));
  const shots = starts.map((_, i) => makeShot(plate(i), images[i]));
  const source = await sharp(path.join(publicDir, 'images/logo.png')).trim({ background: '#00000000', threshold: 8 }).resize({ width: 730 }).png().toBuffer();
  const logo = await loadImage(source);
  const canvas = createCanvas(W * scale, H * scale);
  const ctx = canvas.getContext('2d'); ctx.scale(scale, scale);
  const logoX = mobile ? 64 : 60, logoY = 49, logoWidth = mobile ? 311 : 319;
  const logoHeight = logoWidth * logo.height / logo.width;
  function draw(t) {
    const half = .19;
    let i = 0; while (i + 1 < starts.length && t >= starts[i + 1] + half) i++;
    shots[i](ctx, t - starts[i]);
    const next = starts[i + 1];
    if (next && t > next - half) {
      const u = smooth((t - next + half) / (2 * half));
      const edge = -184 + (W + 368) * u;
      const border = new Path2D(); border.moveTo(edge + 124, -3);
      border.bezierCurveTo(edge + 150, H * .32, edge - 147, H * .67, edge - 125, H + 3);
      const mask = new Path2D(border); mask.lineTo(-W, H + 3); mask.lineTo(-W, -3); mask.closePath();
      paint(ctx, () => { ctx.clip(mask); shots[i + 1](ctx, Math.max(0, t - next)); });
      ctx.strokeStyle = gold; ctx.lineWidth = 4; ctx.stroke(border);
    }
    round(ctx, logoX - 14, logoY - 11, logoWidth + 28, logoHeight + 22, 16, '#102238');
    ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
  }
  draw(1.6);
  fs.writeFileSync(path.join(dest, `${format}.webp`), canvas.encodeSync('webp', 87));
  if (mode === 'poster') {
    if (process.env.FILM_REVIEW_DIR) {
      const dir = path.join(process.env.FILM_REVIEW_DIR, key); fs.mkdirSync(dir, { recursive: true });
      for (const [i, t] of [2, 6, 11, 16, 20, 26].entries()) {
        draw(t); const preview = createCanvas(mobile ? 330 : 480, mobile ? 413 : 270);
        preview.getContext('2d').drawImage(canvas, 0, 0, preview.width, preview.height);
        fs.writeFileSync(path.join(dir, `${format}-${i}.jpg`), preview.encodeSync('jpeg', 90));
      }
    }
    return;
  }
  const music = process.env.FILM_AUDIO || path.join(publicDir, 'videos/vtc/paysage.mp4');
  const audioCodec = process.env.FILM_AUDIO ? ['-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-ar', '48000'] : ['-c:a', 'copy'];
  const credit = process.env.FILM_AUDIO_CREDIT || (process.env.FILM_AUDIO ? '' : 'Musique : Upbeat Funky Groove – AlexGuz (Pixabay, 279019)');
  const outfile = path.join(dest, `${format}.mp4`);
  const ff = spawn('ffmpeg', ['-nostdin', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pixel_format', 'rgba', '-video_size', `${canvas.width}x${canvas.height}`, '-framerate', String(framesPerSecond), '-i', 'pipe:0', '-i', music, '-map', '0:v:0', '-map', '1:a:0', '-t', String(duration), '-filter_threads', '1', '-vf', 'scale=iw:ih:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-threads', '2', '-g', '60', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', ...audioCodec, '-map_metadata', '-1', '-metadata', `title=${story.label} – ${story.title}`, '-metadata', 'artist=Intégrale Academy', '-metadata', `comment=${credit}`, '-movflags', '+faststart', outfile], { stdio: ['pipe', 'ignore', 'inherit'] });
  const finished = once(ff, 'exit');
  for (let i = 0; i < framesPerSecond * duration; i++) {
    const t = i / framesPerSecond;
    if (t <= starts[5] + .23) draw(t);
    if (!ff.stdin.write(canvas.data())) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  const [code] = await finished; if (code !== 0) throw new Error(`ffmpeg exited ${code}`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
