const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const RECORDINGS_DIR = path.join(__dirname, 'recordings');
if (!fs.existsSync(RECORDINGS_DIR)) {
  fs.mkdirSync(RECORDINGS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, RECORDINGS_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9а-яА-ЯёЁ_.\-]/g, '_');
    cb(null, safe);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 * 1024 },
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/recordings', express.static(RECORDINGS_DIR));

app.post('/upload', upload.single('recording'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Fayl topilmadi' });
  }
  console.log(`[YANGI YOZUV] ${req.body.mentor} — ${req.body.lesson} — ${req.file.filename}`);
  res.json({ ok: true, filename: req.file.filename });
});

app.get('/api/recordings', (req, res) => {
  fs.readdir(RECORDINGS_DIR, (err, files) => {
    if (err) return res.status(500).json({ error: 'Papkani o\'qib bo\'lmadi' });
    const list = files
      .filter(f => f.endsWith('.webm') || f.endsWith('.mp4'))
      .map(f => {
        const stat = fs.statSync(path.join(RECORDINGS_DIR, f));
        return { filename: f, size: stat.size, createdAt: stat.birthtime };
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(list);
  });
});

app.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
  console.log(`Yozuvlar shu papkaga saqlanadi: ${RECORDINGS_DIR}`);
});
