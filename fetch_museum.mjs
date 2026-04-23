import fs from 'fs/promises';
import path from 'path';

async function fetchMuseum() {
  console.log("Searching Met Museum API for Roman/Greek sculptures...");
  // Department 13 is Greek and Roman Art
  const searchUrl = 'https://collectionapi.metmuseum.org/public/collection/v1/search?departmentId=13&q=statue&hasImages=true';
  const res = await fetch(searchUrl);
  const data = await res.json();
  const ids = data.objectIDs || [];
  
  // Shuffle IDs to get random interesting ones
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  const validImages = [];
  
  for (let id of ids) {
    if (validImages.length >= 8) break;
    try {
      const objRes = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
      const obj = await objRes.json();
      // Only keep public domain and has an image
      if (obj.isPublicDomain && obj.primaryImageSmall) {
        console.log(`Found: ${obj.title}`);
        validImages.push({
          title: obj.title || 'Classical Art',
          url: obj.primaryImageSmall,
          artist: obj.artistDisplayName || 'Unknown',
          date: obj.objectDate || 'Unknown'
        });
      }
    } catch(e) { }
  }

  console.log(`Downloading ${validImages.length} artworks...`);
  await fs.mkdir('./public/images/museum', { recursive: true });
  
  for (let i=0; i<validImages.length; i++) {
    const imgRes = await fetch(validImages[i].url);
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    const ext = validImages[i].url.split('.').pop().split('?')[0] || 'jpg';
    const filename = `art_${i}.${ext}`;
    await fs.writeFile(`./public/images/museum/${filename}`, buffer);
    validImages[i].localPath = `/images/museum/${filename}`;
  }

  await fs.writeFile('./public/images/museum/data.json', JSON.stringify(validImages, null, 2));
  console.log("Finished downloading and saving museum data.");
}

fetchMuseum();
