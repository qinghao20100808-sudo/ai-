# File2Voice Frontend

A React application for converting documents to speech using a backend API.

## Project Setup

### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

### 2. Development Mode
Runs the app in development mode.
```bash
npm run dev
```
Note: In dev mode, you might need to configure `vite.config.ts` proxy to forward `/api` requests to your backend (e.g., localhost:8080) to avoid CORS issues if the backend isn't serving the frontend during dev.

### 3. Build for Production
Builds the app for production to the `dist` folder.
```bash
npm run build
```

## Deployment on Ubuntu with Nginx

This setup assumes the Backend and Frontend are served from the same domain/port.

1.  **Build the Project:**
    Run `npm run build` locally or on the server. This creates a `dist` directory.

2.  **Copy Files:**
    Move the contents of `dist` to your web server directory.
    ```bash
    sudo mkdir -p /var/www/file2voice
    sudo cp -r dist/* /var/www/file2voice/
    ```

3.  **Configure Nginx:**
    Edit your site configuration (e.g., `/etc/nginx/sites-available/default`).

    ```nginx
    server {
        listen 80;
        server_name yourdomain.com;

        root /var/www/file2voice;
        index index.html;

        # 1. Serve Frontend Static Files
        location / {
            try_files $uri $uri/ /index.html;
        }

        # 2. Proxy API Requests to Backend (running on port 8080 usually)
        location /api/ {
            proxy_pass http://localhost:8080/api/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            client_max_body_size 10M; # Allow larger file uploads
        }

        # 3. Proxy Audio File Requests
        # Assuming the backend stores generated files in a folder and serves them via HTTP,
        # OR the backend serves them directly.
        location /files/ {
            proxy_pass http://localhost:8080/files/;
        }
    }
    ```

4.  **Restart Nginx:**
    ```bash
    sudo systemctl restart nginx
    ```

Now accessing `http://yourdomain.com` will load the React app.
- Uploads go to `http://yourdomain.com/api/extract` -> Proxied to Backend.
- Audio generation goes to `http://yourdomain.com/api/speak` -> Proxied to Backend.
- Audio playback goes to `http://yourdomain.com/files/xyz.mp3` -> Proxied to Backend.
