const { sendNotification } = require('./service/fcmService');

const main = async () => {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.log('Usage: node src/index.js <device_token> <title> <body> [data_json_string]');
    process.exit(1);
  }

  const [token, title, body, dataString] = args;
  let data = {};

  if (dataString) {
    try {
      data = JSON.parse(dataString);
    } catch (e) {
      console.error('Error parsing data JSON string:', e.message);
      process.exit(1);
    }
  }

  console.log(`Sending notification to ${token}...`);
  console.log(`Title: ${title}`);
  console.log(`Body: ${body}`);
  if (Object.keys(data).length > 0) {
    console.log('Data:', data);
  }

  try {
    await sendNotification(token, title, body, data);
    console.log('Done.');
  } catch (error) {
    console.error('Failed to send notification.');
    process.exit(1);
  }
};

main();


