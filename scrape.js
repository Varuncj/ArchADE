import https from 'node:https';
import fs from 'node:fs';

function scrapeImages(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        const matches = body.match(/https:\/\/static\.wixstatic\.com\/media\/[a-zA-Z0-9_\-~]+\.(jpg|jpeg|png|webp)/g) || [];
        resolve(matches);
      });
      res.on('error', reject);
    });
  });
}

async function run() {
  const homeImages = await scrapeImages('https://archade2020.wixsite.com/home');
  const portfolioImages = await scrapeImages('https://archade2020.wixsite.com/home/portfolio');
  
  const allImages = [...new Set([...homeImages, ...portfolioImages])];
  fs.writeFileSync('images_utf8.json', JSON.stringify(allImages, null, 2), 'utf-8');
}

run();
