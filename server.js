import express from 'express';
import dotenv from 'dotenv';
import WebHookRoutes from './routes/webhook.js';
const PORT = process.env.PORT || 6969;
const app = express();
// Save raw body before Express parses JSON
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

app.use('/api',WebHookRoutes);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

