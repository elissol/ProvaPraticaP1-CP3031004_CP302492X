const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

const userRoutes = require('./routes/userRoutes');

app.use('/users', userRoutes);

app.get('/health', (req, res) => res.json({ service: 'UserService', status: 'UP' }));

app.listen(PORT, () => {
  console.log('UserService rodando na porta ' + PORT);
});
