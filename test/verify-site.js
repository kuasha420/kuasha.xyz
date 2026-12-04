// # agyis: allow-shrink
/**
 * Automated Verification Suite for kuasha.xyz (2026)
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');

function assert(condition, message) {
  if (!condition) {
    console.error(`ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`OK: ${message}`);
}

const indexPath = path.join(rootDir, 'index.html');
assert(fs.existsSync(indexPath), 'index.html exists');
const html = fs.readFileSync(indexPath, 'utf-8');

for (const id of ['hero', 'architecture', 'resumes', 'opensource', 'journey', 'chickentech', 'contact']) {
  assert(html.includes(`id="${id}"`), `Section id="${id}" exists`);
}

assert(html.includes('class="skip-link"'), 'Skip-link exists');
assert(html.includes('href="#main-title"'), 'Skip-link targets main heading');
assert(fs.readFileSync(path.join(rootDir, 'CNAME'), 'utf-8').trim() === 'kuasha.xyz', 'CNAME intact');

const pdfs = [
  'Arafat_Zahan_Curriculum_Vitae.pdf',
  'Arafat_Zahan_AI_Engineer_CV.pdf',
  'Arafat_Zahan_FullStack_AI_Engineer_CV.pdf',
  'Arafat_Zahan_Systems_Architect_CV.pdf',
  'Arafat_Zahan_Staff_FullStack_CV.pdf',
  'Arafat_Zahan_Founding_Engineer_CV.pdf',
  'Arafat_Zahan_Executive_Resume.pdf'
];
for (const pdf of pdfs) {
  const p = path.join(rootDir, 'assets/pdf', pdf);
  assert(fs.existsSync(p) && fs.statSync(p).size > 40000, `PDF valid: ${pdf}`);
}

for (const js of ['assets/js/architecture.js', 'assets/js/command-palette.js', 'assets/js/app.js']) {
  const p = path.join(rootDir, js);
  assert(fs.existsSync(p), `JS exists: ${js}`);
  execSync(`node --check "${p}"`);
}

const css = fs.readFileSync(path.join(rootDir, 'assets/css/styles.css'), 'utf-8');
assert(!css.includes('transition: all'), 'No transition: all in CSS');
assert(css.includes('prefers-reduced-motion'), 'Respects prefers-reduced-motion');
assert(css.includes('light-dark('), 'Uses modern light-dark() tokens');
assert(!html.includes('—') && !html.includes(' – '), 'No em-dashes or spaced en-dashes in HTML');

for (const fact of ['3M+', '236', '18-person', '10k+', 'agyis-harness', 'ChickenTech', 'kuasha420@gmail.com']) {
  assert(html.includes(fact), `Verified fact present: ${fact}`);
}

const allText = html + fs.readFileSync(path.join(rootDir, 'assets/js/architecture.js'), 'utf-8') + fs.readFileSync(path.join(rootDir, 'assets/js/app.js'), 'utf-8');
for (const eph of ['2,831', '4,652', 'v1.2.6', '658 commits', '467 commits', '3,856', '101,940', 'overwriteResult']) {
  assert(!allText.includes(eph), `No ephemeral metric/jargon leaked: ${eph}`);
}

console.log('ALL kuasha.xyz VERIFICATION CHECKS PASSED!');
