const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

const paymentRoutes = require('./routes/paymentRoutes');

app.use('/payments', paymentRoutes);

app.get('/health', (req, res) => res.json({ service: 'PaymentService', status: 'UP' }));

app.listen(PORT, () => {
  console.log('PaymentService rodando na porta ' + PORT);
});
