const express = require('express');
const akunController = require('./controllers/akunController');

const app = express();

app.use(express.json());

// Route halaman utama
app.get('/', (req, res) => {
  res.send('API Jual Beli Akun Mobile Legends berjalan!');
});

// Routing Endpoint Akun
app.get('/akun', akunController.getAllAkun);
app.get('/akun/:id_akun', akunController.getAkunById);
app.post('/akun', akunController.createAkun);
app.put('/akun/:id_akun', akunController.updateAkun);
app.delete('/akun/:id_akun', akunController.deleteAkun);

module.exports = app;