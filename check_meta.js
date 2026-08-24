import sharp from 'sharp';

async function check() {
  console.log('img1:', await sharp('img1.png').metadata());
  console.log('img2:', await sharp('img2.png').metadata());
}
check();
