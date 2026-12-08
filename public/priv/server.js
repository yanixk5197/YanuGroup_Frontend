const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const http = require('http');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const PORT = 1314;

//const privateKey = fs.readFileSync('/etc/letsencrypt/live/yanu-group.com/privkey.pem', 'utf8');
//const certificate = fs.readFileSync('/etc/letsencrypt/live/yanu-group.com/fullchain.pem', 'utf8');
//const credentials = { key: privateKey, cert: certificate };

app.use(express.json());
app.use(cors({
  origin: '*', //'https://yanu-group.com'
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ---------- /items Route ----------
app.get('/yanugroupshopitemsloader', async (req, res) => {
  const filePath = path.join(__dirname, 'items.json');
  try {
    const data = await fs.promises.readFile(filePath, 'utf8');
    const products = JSON.parse(data);
    res.json(products);
  } catch (err) {
    console.error('Fehler beim Lesen/Parsen der Datei:', err);
    res.status(500).json({ error: 'Fehler beim Laden der Produkte.' });
  }
});

// ---------- /orders Routen ----------
const ordersFile = path.join(__dirname, 'orders.json');

function readOrders() {
  if (fs.existsSync(ordersFile)) {
    return JSON.parse(fs.readFileSync(ordersFile));
  }
  return [];
}

function writeOrders(orders) {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
}

app.post('/yanugroupshopordersloader', (req, res) => {
  const { name, products, email, phone, paid } = req.body;

  if (!name || !Array.isArray(products) || products.length === 0 || !email || !phone || paid === undefined) {
    return res.status(400).send('Name, Produkte (Array), E-Mail, Telefonnummer und Bezahlstatus müssen angegeben werden!');
  }

  const orders = readOrders();
  const newOrder = { id: Date.now(), name, products, email, phone, paid };

  orders.push(newOrder);
  writeOrders(orders);

  res.status(201).json(newOrder);
});

app.get('/yanugroupshopordersloader', (req, res) => {
  const orders = readOrders();
  res.json(orders);
});

app.delete('/yanugroupshopordersloader/:id', (req, res) => {
  const orders = readOrders();
  const orderId = parseInt(req.params.id);
  const updatedOrders = orders.filter(order => order.id !== orderId);
  writeOrders(updatedOrders);
  res.status(200).send('Bestellung gelöscht');
});

app.patch('/yanugroupshopordersloader/:id/togglePaid', (req, res) => {
  const orders = readOrders();
  const orderId = parseInt(req.params.id);

  const order = orders.find(order => order.id === orderId);
  if (order) {
    order.paid = !order.paid;
    writeOrders(orders);
    res.status(200).send('Status aktualisiert');
  } else {
    res.status(404).send('Bestellung nicht gefunden');
  }
});

// -------------------NEUE APIS mit MySQL

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Statische Dateien
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use(express.static('public'));

// MySQL Verbindung
const db = mysql.createConnection({
  host: 'localhost',
  user: 'shop',
  password: 'AudiRS738!',
  database: 'yanugroupshop'
});

db.connect(err => {
  if (err) return console.error('DB Verbindung fehlgeschlagen:', err);
  console.log('✅ Mit MySQL verbunden!');
});

// ------------------ API ------------------

// Alle Produkte abrufen
app.get('/api/items', (req, res) => {
  const query = `
    SELECT i.*, GROUP_CONCAT(ii.image_path) AS images
    FROM items i
    LEFT JOIN item_images ii ON i.id = ii.item_id
    GROUP BY i.id
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results.map(r => ({
      ...r,
      images: r.images ? r.images.split(',') : []
    })));
  });
});

// Produkt erstellen
app.post('/api/items', (req, res) => {
  const { name, description, price, quantity, sold_out, images } = req.body;
  const query = 'INSERT INTO items (name, description, price, quantity, sold_out) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [name, description, price, quantity, sold_out ? 1 : 0], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const itemId = result.insertId;

    if (images && images.length > 0) {
      const imgQuery = 'INSERT INTO item_images (item_id, image_path) VALUES ?';
      const values = images.map(img => [itemId, img]);
      db.query(imgQuery, [values], err2 => {
        if (err2) return res.status(500).json({ error: err2.message });
        res.json({ id: itemId });
      });
    } else {
      res.json({ id: itemId });
    }
  });
});

// Produkt aktualisieren
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });
  
  const { name, description, price, quantity, sold_out, images } = req.body;
  const query = 'UPDATE items SET name=?, description=?, price=?, quantity=?, sold_out=? WHERE id=?';
  
  db.query(query, [name, description, price, quantity, sold_out ? 1 : 0, id], err => {
    if (err) return res.status(500).json({ error: err.message });

    // Bilder aktualisieren
    db.query('DELETE FROM item_images WHERE item_id=?', [id], err2 => {
      if (err2) return res.status(500).json({ error: err2.message });
      
      if (images && images.length > 0) {
        const imgQuery = 'INSERT INTO item_images (item_id, image_path) VALUES ?';
        const values = images.map(img => [id, img]);
        db.query(imgQuery, [values], err3 => {
          if (err3) return res.status(500).json({ error: err3.message });
          res.json({ success: true });
        });
      } else {
        res.json({ success: true });
      }
    });
  });
});

// Produkt löschen
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });
  
  // Zuerst die Bilder löschen (wegen FOREIGN KEY CONSTRAINT)
  db.query('DELETE FROM item_images WHERE item_id=?', [id], err => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Dann das Item löschen
    db.query('DELETE FROM items WHERE id=?', [id], err2 => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ success: true });
    });
  });
});

app.use(express.static('public'));

http.createServer(app).listen(PORT, '0.0.0.0', () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
