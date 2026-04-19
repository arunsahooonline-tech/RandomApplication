const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const DATA_FILE = path.join(DATA_DIR, 'images.json');
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOADS_DIR);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  }
});

const upload = multer({ storage });

function readData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.use('/uploads', express.static(UPLOADS_DIR));

app.get('/api/images', (req, res) => {
  const items = readData();
  // Ensure url field exists
  const host = req.get('host');
  const protocol = req.protocol;
  const withUrls = items.map(item => ({
    ...item,
    url: item.filename ? `${protocol}://${host}/uploads/${item.filename}` : null
  }));
  res.json(withUrls);
});

app.post('/api/images', upload.single('file'), (req, res) => {
  const { title = '', blog = '' } = req.body;
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'No file uploaded' });

  const items = readData();
  const newItem = {
    id: Date.now().toString(),
    filename: file.filename,
    originalname: file.originalname,
    title,
    blog,
    createdAt: new Date().toISOString()
  };
  items.unshift(newItem);
  writeData(items);

  const host = req.get('host');
  const protocol = req.protocol;
  newItem.url = `${protocol}://${host}/uploads/${file.filename}`;

  res.json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
