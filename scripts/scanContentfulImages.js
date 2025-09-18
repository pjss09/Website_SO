const fs = require('fs');
const path = require('path');
const { createClient } = require('contentful');

function readEnv(filePath) {
  const p = path.resolve(filePath);
  if (!fs.existsSync(p)) return {};
  const content = fs.readFileSync(p, 'utf8');
  const lines = content.split(/\r?\n/);
  const out = {};
  for (const line of lines) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (m) {
      let val = m[2];
      // strip optional quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      out[m[1]] = val;
    }
  }
  return out;
}

async function main() {
  const env = readEnv(path.join(__dirname, '..', '.env.local'));
  const space = env.CONTENTFUL_SPACE_ID;
  const accessToken = env.CONTENTFUL_ACCESS_TOKEN;
  if (!space || !accessToken) {
    console.error('Missing CONTENTFUL_SPACE_ID or CONTENTFUL_ACCESS_TOKEN in .env.local');
    process.exit(2);
  }
  const client = createClient({ space, accessToken });
  const entries = await client.getEntries({ content_type: 'product', limit: 1000 });
  const hosts = new Set();
  for (const item of entries.items) {
    try {
      const url = item?.fields?.image?.[0]?.fields?.file?.url;
      if (!url) continue;
      let full = url;
      if (full.startsWith('//')) full = 'https:' + full;
      if (!full.startsWith('http')) full = 'https://' + full;
      try {
        const u = new URL(full);
        hosts.add(u.hostname);
      } catch (e) {
        // ignore
      }
    } catch (e) {
      // ignore
    }
  }
  if (hosts.size === 0) {
    console.log('No image hosts found in Contentful entries.');
  } else {
    console.log('Found hosts:\n' + [...hosts].join('\n'));
  }
}

main().catch(err => { console.error(err); process.exit(1); });
