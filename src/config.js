require('dotenv').config();
const path = require('path');

module.exports = {
  googleApplicationCredentials: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  projectId: process.env.FCM_PROJECT_ID,
};

