const express = require('express');
const app = express();
app.use(express.static('.'));
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.post('/api/order', (req, res) => res.json({ success: true, message: 'Order diterima!' }));
module.exports = app;
if (require.main === module) app.listen(3000);
