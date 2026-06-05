import { Jimp } from 'jimp';

console.log("Loading logo.png...");
Jimp.read('public/logo.png')
  .then(image => {
    console.log("Scanning pixels to remove white background...");
    
    let count = 0;
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // White/off-white is highly neutral (R, G, B are high and very close in value)
      const isNeutralWhite = (
        r > 215 && g > 215 && b > 215 &&
        Math.abs(r - g) < 12 &&
        Math.abs(g - b) < 12 &&
        Math.abs(r - b) < 12
      );
      
      if (isNeutralWhite) {
        this.bitmap.data[idx + 3] = 0; // Set Alpha to transparent
        count++;
      }
    });
    
    console.log(`Made ${count} background pixels transparent.`);
    image.write('public/logo.png');
    console.log("transparent logo.png written successfully!");
  })
  .catch(err => {
    console.error("Error processing image:", err);
  });
