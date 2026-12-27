import sharp from 'sharp';
import path from 'node:path';

const svg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#06131f"/>
      <stop offset="60%" stop-color="#0b2234"/>
      <stop offset="100%" stop-color="#103149"/>
    </linearGradient>
    <radialGradient id="glow" cx="82%" cy="18%" r="55%">
      <stop offset="0%" stop-color="#1f5eff" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#1f5eff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="64" y="64" width="1072" height="502" rx="28" fill="#0b1d33" fill-opacity="0.58" stroke="#5ce1ff" stroke-opacity="0.28" stroke-width="2"/>
  <text x="120" y="195" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3.5" fill="#5ce1ff">AMBSTECH · HOUSTON &amp; TEXAS · US &amp; INDIA</text>
  <text x="120" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="800" fill="#ffffff">Enterprise IT, Salesforce,</text>
  <text x="120" y="360" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="800" fill="#5ce1ff">Cloud, Data &amp; AI Consulting</text>
  <text x="120" y="430" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" fill="#cbd5e1">Agentforce · Cybersecurity · DevOps · Public Sector Modernization</text>
  <text x="120" y="510" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">ambstech.com  ·  +1 (346) 780-2220  ·  salesinq@ambstech.com</text>
</svg>
`);

const outPath = path.resolve(process.cwd(), 'public/images/og-default.png');
const logoPath = path.resolve(process.cwd(), 'public/images/logo.png');

const resizedLogo = await sharp(logoPath).resize(72, 71).png().toBuffer();

await sharp(svg)
  .composite([{ input: resizedLogo, top: 102, left: 1015 }])
  .png({ compressionLevel: 9 })
  .toFile(outPath);

const meta = await sharp(outPath).metadata();
console.log(`Generated ${outPath} (${meta.width}x${meta.height})`);
