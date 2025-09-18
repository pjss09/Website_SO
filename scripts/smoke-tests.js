const fs = require('fs');
const path = require('path');

function checkFileContains(relPath, regex) {
  const filePath = path.resolve(__dirname, '..', relPath);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing file: ${filePath}`);
    return false;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  return regex.test(content);
}

const tests = [
  { file: 'src/app/wishlist/page.tsx', regex: /Your Wishlist/i },
  { file: 'src/app/bookings/page.tsx', regex: /Book an Appointment/i }
];

let fail = false;
for (const t of tests) {
  const ok = checkFileContains(t.file, t.regex);
  console.log(`${t.file}: ${ok ? 'OK' : 'MISSING'}`);
  if (!ok) fail = true;
}

process.exit(fail ? 1 : 0);
