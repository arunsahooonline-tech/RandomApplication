# theskywalklers

Small fullstack demo project: React frontend + Express backend.

Features
- Admin UI to upload images and add a short blog text.
- Images are stored on the server and served to the frontend as banners.

Quick start (Windows PowerShell)

1. Install dependencies for server and client:

```powershell
npm install --prefix .\server
npm install --prefix .\client
```

2. Start the server (runs on port 4000):

```powershell
npm start --prefix .\server
```

3. Start the client (runs on port 5173 by default):

```powershell
npm run dev --prefix .\client
```

4. Open the client in the browser (default Vite port): http://localhost:5173

API
- GET /api/images -> returns JSON array of images and metadata
- POST /api/images -> multipart/form-data upload: fields: file (image), title, blog

Notes
- This is a small demo scaffold. For production, add authentication for the admin endpoints, persistent storage (DB), validation, and security hardening.
