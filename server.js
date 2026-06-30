const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'kanglinghui2024';
const SECRET = 'klh-secret-' + Date.now();
const DB_FILE = path.join(__dirname, 'data.json');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

// Init DB
function readDB() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch(e) { return { registrations: [], partners: [], contacts: [] }; }
}
function writeDB(db) { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8'); }
function nextId(arr) { return arr.length > 0 ? Math.max(...arr.map(i => i.id)) + 1 : 1; }

// Auth helpers
function createToken() { return crypto.createHmac('sha256', SECRET).update(ADMIN_PASS + Date.now()).digest('hex'); }
let validTokens = [];

function authMiddleware(req, res, next) {
  const token = req.headers['x-auth-token'];
  if (token && validTokens.includes(token)) return next();
  res.status(401).json({ error: '未登录' });
}

// Middleware
app.use(express.json());
app.use('/uploads', express.static(UPLOAD_DIR));

// Admin panel
app.use('/admin', express.static(path.join(__dirname, 'admin')));

// Serve other static files (but not server.js etc)
app.use(express.static(__dirname, {
  index: ["index.html"],
  dotfiles: 'ignore',
  setHeaders: (res, fp) => {
    if (fp.endsWith('.html')) res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (fp.endsWith('.css')) res.setHeader('Content-Type', 'text/css; charset=utf-8');
    if (fp.endsWith('.js')) res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  }
}));

// ============ PUBLIC API ============

app.post('/api/registration', (req, res) => {
  const { name, phone, age, service, people, message } = req.body;
  if (!name || !phone) return res.status(400).json({ error: '姓名和电话为必填项' });
  const db = readDB();
  db.registrations.push({
    id: nextId(db.registrations), name, phone, age: age || '', service: service || '',
    people: people || '1', message: message || '', createdAt: new Date().toISOString(), read: false
  });
  writeDB(db);
  res.json({ success: true, message: '报名成功！我们会尽快与您联系。' });
});

app.post('/api/partner', (req, res) => {
  const { name, phone, org_name, cooperation_type, message } = req.body;
  if (!name || !phone) return res.status(400).json({ error: '姓名和电话为必填项' });
  const db = readDB();
  db.partners.push({
    id: nextId(db.partners), name, phone, org_name: org_name || '',
    cooperation_type: cooperation_type || '', message: message || '',
    createdAt: new Date().toISOString(), read: false
  });
  writeDB(db);
  res.json({ success: true, message: '提交成功！招商合作专员会尽快与您联系。' });
});

app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;
  if (!name || !phone) return res.status(400).json({ error: '姓名和电话为必填项' });
  const db = readDB();
  db.contacts.push({
    id: nextId(db.contacts), name, phone, message: message || '',
    createdAt: new Date().toISOString(), read: false
  });
  writeDB(db);
  res.json({ success: true, message: '留言已收到，感谢您的反馈！' });
});

// ============ ADMIN API ============

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = createToken();
    validTokens.push(token);
    return res.json({ success: true, token });
  }
  res.status(401).json({ error: '账号或密码错误' });
});

app.post('/api/admin/logout', authMiddleware, (req, res) => {
  const token = req.headers['x-auth-token'];
  validTokens = validTokens.filter(t => t !== token);
  res.json({ success: true });
});

app.get('/api/admin/data', authMiddleware, (req, res) => {
  res.json(readDB());
});

app.delete('/api/admin/data/:type/:id', authMiddleware, (req, res) => {
  const { type, id } = req.params;
  if (!['registrations', 'partners', 'contacts'].includes(type)) {
    return res.status(400).json({ error: '无效的数据类型' });
  }
  const db = readDB();
  const idx = db[type].findIndex(i => i.id === parseInt(id));
  if (idx === -1) return res.status(404).json({ error: '记录不存在' });
  db[type].splice(idx, 1);
  writeDB(db);
  res.json({ success: true });
});

app.put('/api/admin/data/:type/:id/read', authMiddleware, (req, res) => {
  const { type, id } = req.params;
  if (!['registrations', 'partners', 'contacts'].includes(type)) {
    return res.status(400).json({ error: '无效的数据类型' });
  }
  const db = readDB();
  const item = db[type].find(i => i.id === parseInt(id));
  if (!item) return res.status(404).json({ error: '记录不存在' });
  item.read = true;
  writeDB(db);
  res.json({ success: true });
});

// File upload for media management
const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.png';
    cb(null, Date.now() + '-' + Math.round(Math.random()*10000) + ext);
  }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

app.post('/api/admin/upload', authMiddleware, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: '请选择文件' });
  res.json({ success: true, url: '/uploads/' + req.file.filename, filename: req.file.filename });
});

app.get('/api/admin/files', authMiddleware, (req, res) => {
  if (!fs.existsSync(UPLOAD_DIR)) return res.json([]);
  const files = fs.readdirSync(UPLOAD_DIR).map(f => {
    const stat = fs.statSync(path.join(UPLOAD_DIR, f));
    return { name: f, url: '/uploads/' + f, size: stat.size, time: stat.mtime.toISOString() };
  }).sort((a, b) => b.time.localeCompare(a.time));
  res.json(files);
});

app.delete('/api/admin/files/:name', authMiddleware, (req, res) => {
  const fp = path.join(UPLOAD_DIR, req.params.name);
  if (fs.existsSync(fp)) fs.unlinkSync(fp);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log('康龄汇后台系统已启动 >> http://localhost:' + PORT);
  console.log('管理后台 >> http://localhost:' + PORT + '/admin');
  console.log('默认账号: admin / kanglinghui2024');
});
