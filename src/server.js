const express = require('express');
const path = require('path');
const { sendNotification } = require('./service/fcmService');
const config = require('./config');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// API Endpoint to send notification
app.post('/api/send', async (req, res) => {
  const { token, title, body, data } = req.body;

  if (!token || !title || !body) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: token, title, body'
    });
  }

  let payloadData = {};
  if (data) {
    try {
      payloadData = typeof data === 'string' ? JSON.parse(data) : data;
    } catch (error) {
      return res.status(400).json({
        success: false,
        error: 'Invalid JSON format in data field'
      });
    }
  }

  try {
    const messageId = await sendNotification(token, title, body, payloadData);
    return res.json({ success: true, messageId });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to send notification'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Ensure GOOGLE_APPLICATION_CREDENTIALS is set in your .env file');
});


