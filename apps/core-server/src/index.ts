import express from 'express';

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (_req, res) => {
  res.send('Hello from Core Server!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
