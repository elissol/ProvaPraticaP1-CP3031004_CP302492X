const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

const inventoryRoutes = require('./routes/inventoryRoutes');

app.use('/inventory', inventoryRoutes);

app.get('/health', (req, res) => res.json({ service: 'InventoryService', status: 'UP' }));

app.listen(PORT, () => {
  console.log('InventoryService rodando na porta ' + PORT);
});
