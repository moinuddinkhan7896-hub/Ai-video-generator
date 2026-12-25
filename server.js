const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => res.send('AI Video Generator Server is running'));

app.post('/generate', (req, res) => {
  const { prompt } = req.body;
  res.json({ status: 'success', prompt });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
