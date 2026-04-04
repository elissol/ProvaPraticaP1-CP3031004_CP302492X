const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const productRoutes = require('./routes/productRoutes');

app.use('/products', productRoutes);

app.get('/health', (req, res) => res.json({ service: 'ProductService', status: 'UP' }));

app.listen(PORT, () => {
  console.log('ProductService rodando na porta ' + PORT);
});
