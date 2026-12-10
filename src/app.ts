import express from 'express';
import path from 'path';
import fs from 'fs'
const app = express();
const port = 3000;

// Serve static files from public
app.use(express.static("src/public"));

// Home route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// donwload a file
app.get('/download', (req, res) => {
    const filepath = path.join(
        process.cwd(),
        'src',
        'public',
        'images',
        'visibiliy.jpg'
    );

    res.download(filepath);
});




const imageDir = path.join(process.cwd(), 'src', 'public', 'images');

console.log('Folder exists:', fs.existsSync(imageDir));
console.log('Files inside:', fs.readdirSync(imageDir));
app.listen(port, () => {
  console.log(`BADUKSA API listening on port ${port}`);
});