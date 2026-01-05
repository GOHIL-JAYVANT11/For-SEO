require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const propertyRouter = require('./routers/propertyRouter');

const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect(process.env.MONGOURI || process.env.MONGO_URL)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB Connection Error:', err));

app.use(cors());
app.use(express.json());

app.use('/api', propertyRouter);

app.get('/', (req, res) => {
  res.send('SEO Backend is running');
});

app.listen(port, () => {
  console.log('for SEO backend is Ready');
});
