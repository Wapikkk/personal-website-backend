const express = require('express');
const cors = require('cors');
require('dotenv').config();

const projectRoutes = require ('../src/routes/projectRoutes');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.use('/api/projects', projectRoutes);

app.get('/', (req, res) => {
  res.send('Personal Website Backend API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});