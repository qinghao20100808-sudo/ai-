# File2Voice Backend

This is the backend service for the File2Voice application, providing PDF/DOCX text extraction and Text-to-Speech (TTS) capabilities.

## Deployment on Ubuntu

### Prerequisites

1.  **Update System:**
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```

2.  **Install Python 3.10+ and venv:**
    ```bash
    sudo apt install python3 python3-pip python3-venv -y
    ```

3.  **Install FFmpeg (Required for audio merging):**
    ```bash
    sudo apt install ffmpeg -y
    ```

### Installation

1.  **Clone the repository (or copy files):**
    Assuming files are in `/home/ubuntu/file2voice/backend`.

2.  **Create and Activate Virtual Environment:**
    ```bash
    cd /home/ubuntu/file2voice/backend
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

### Running the Service

**Manual Run:**
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

**Systemd Service (Auto-start):**

1.  Edit `deploy/systemd/file2voice.service` to match your user and paths if different from default (`/home/ubuntu/file2voice/backend`).
2.  Copy the service file:
    ```bash
    sudo cp deploy/systemd/file2voice.service /etc/systemd/system/
    ```
3.  Reload systemd and start service:
    ```bash
    sudo systemctl daemon-reload
    sudo systemctl start file2voice
    sudo systemctl enable file2voice
    ```
4.  Check status:
    ```bash
    sudo systemctl status file2voice
    ```

### Nginx Configuration

1.  **Install Nginx:**
    ```bash
    sudo apt install nginx -y
    ```

2.  **Configure Nginx:**
    Copy the provided configuration example:
    ```bash
    sudo cp deploy/nginx.conf /etc/nginx/sites-available/file2voice
    ```
    *Edit `/etc/nginx/sites-available/file2voice` to set your actual `server_name`.*

3.  **Enable Site:**
    ```bash
    sudo ln -s /etc/nginx/sites-available/file2voice /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl restart nginx
    ```

## API Endpoints

### 1. Extract Text
*   **URL:** `/api/extract`
*   **Method:** `POST`
*   **Content-Type:** `multipart/form-data`
*   **Body:** `file` (PDF or DOCX)
*   **Response:** `{ "text": "extracted text..." }`

### 2. Text to Speech
*   **URL:** `/api/speak`
*   **Method:** `POST`
*   **Content-Type:** `application/json`
*   **Body:**
    ```json
    {
        "text": "Text to speak...",
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "+0%",
        "volume": "+0%"
    }
    ```
*   **Response:** `{ "mp3_url": "/files/<uuid>.mp3" }`

### 3. Get Audio File
*   **URL:** `/files/{filename}`
*   **Method:** `GET`
*   **Response:** Audio file (MP3)
