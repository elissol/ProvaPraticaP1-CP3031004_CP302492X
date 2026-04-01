const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

const orderRoutes = require('./routes/orderRoutes');

app.use('/orders', orderRoutes);

app.get('/health', (req, res) => res.json({ service: 'OrderService', status: 'UP' }));

app.listen(PORT, () => {
  console.log('OrderService rodando na porta ' + PORT);
});
