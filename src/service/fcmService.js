const admin = require('firebase-admin');
const config = require('../config');
const path = require('path');
const fs = require('fs');

/**
 * Initializes the Firebase Admin SDK
 */
const initFirebase = () => {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const serviceAccountPath = config.googleApplicationCredentials;

  if (!serviceAccountPath) {
    throw new Error('GOOGLE_APPLICATION_CREDENTIALS is not defined in configuration.');
  }

  // Resolve path relative to cwd if it's not absolute
  const resolvedPath = path.isAbsolute(serviceAccountPath)
    ? serviceAccountPath
    : path.resolve(process.cwd(), serviceAccountPath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Service account file not found at: ${resolvedPath}`);
  }

  const serviceAccount = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));

  return admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: config.projectId || serviceAccount.project_id,
  });
};

/**
 * Sends a notification to a specific device token using FCM V1 API.
 *
 * @param {string} token - The device registration token.
 * @param {string} title - Notification title.
 * @param {string} body - Notification body.
 * @param {Object} [data] - Optional data payload.
 * @returns {Promise<string>} - The message ID.
 */
const sendNotification = async (token, title, body, data = {}) => {
  const app = initFirebase();
  const messaging = admin.messaging(app);

  const message = {
    notification: {
      title,
      body,
    },
    data,
    token,
  };

  try {
    const response = await messaging.send(message);
    console.log('Successfully sent message:', response);
    return response;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

module.exports = {
  sendNotification,
};
