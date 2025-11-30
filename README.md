# Send Notification Tool

This tool sends push notifications to mobile devices using Firebase Cloud Messaging (FCM) V1 API. It supports both a Command Line Interface (CLI) and a Web UI.

## Setup

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Configure Environment:**
    Create a `.env` file in the root directory:

    ```env
    GOOGLE_APPLICATION_CREDENTIALS=./path/to/your-service-account.json
    PORT=3000
    ```

3.  **Service Account File:**
    Place your Firebase Service Account JSON file in the project directory or provide the absolute path in the `.env` file.

## Usage

### Web Interface (Recommended)

Start the web server:

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### CLI

Run the script directly from the terminal:

```bash
npm run cli <device_token> "<title>" "<body>" '[optional_data_json]'
```

**Example:**

```bash
npm run cli "fcm_token" "Hello" "World" '{"type": "promo"}'
```
