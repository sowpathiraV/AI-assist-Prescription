# AI-Assisted Prescription Digitization and Drug Interaction Checker

This project provides a full-stack workflow for uploading handwritten prescription images, extracting text through OCR, identifying drug names, and checking possible interactions through a mock or DrugBank-backed service.

## Features

- Flask backend with JWT authentication and SQLAlchemy ORM
- React + Tailwind frontend with responsive upload, results, and history pages
- OpenCV preprocessing pipeline for prescription images
- Mock-first OCR and drug interaction flow so the system runs without heavy external dependencies
- PostgreSQL-ready configuration with SQLite fallback
- Local file storage using `uploads`, `processed`, `outputs`, and `temp`
- Migration guidance with Flask-Migrate

## Project Structure

```text
AI Assist/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── src/
├── uploads/
├── processed/
├── outputs/
├── temp/
└── .env.example
```

## Backend Setup

1. Create and activate a virtual environment.
2. Install Python dependencies:

   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. Copy the environment template from the project root:

   ```bash
   copy ..\.env.example .env
   ```

4. Start the API server:

   ```bash
   python app.py
   ```

The API runs at `http://localhost:5000`.

## Frontend Setup

1. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   ```

2. Create a frontend environment file if needed:

   ```bash
   copy ..\.env.example .env
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

The frontend runs at `http://localhost:5173`.

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Prescription

- `POST /api/prescription/upload`
- `GET /api/prescription/:id`
- `GET /api/prescription/history`

### Drug

- `POST /api/drug/check-interactions`

## Storage Behavior

- `uploads/`: original uploaded prescription images
- `processed/`: OpenCV-cleaned image copies used by OCR
- `outputs/`: OCR text output files
- `temp/`: temporary processing data

The backend creates these directories automatically and removes stale files from `processed/` and `temp/` based on `FILE_RETENTION_HOURS`.

## OCR Modes

- `OCR_MODE=mock`: always returns realistic sample output so the app runs fast and reliably
- `OCR_MODE=trocr`: attempts to load Microsoft TrOCR; if loading fails, the service falls back to mock mode automatically

## Drug Interaction Modes

- `DRUG_API_MODE=mock`: uses built-in interaction pairs for offline functionality
- `DRUG_API_MODE=drugbank`: sends pairwise checks to a DrugBank-style endpoint if an API key is configured

## Database Notes

- SQLite is the default fallback database
- PostgreSQL can be enabled by setting `DATABASE_URL`
- Flask-Migrate commands are documented in `backend/database/migrations.md`

## Security Notes

- Passwords are hashed with Werkzeug
- JWT protects upload, history, and result routes
- Image uploads are validated by extension and size
- Unique filenames prevent collisions and reduce overwrite risk

## Production Considerations

- Replace development secrets in `.env`
- Use PostgreSQL in production
- Put Flask behind Gunicorn or another WSGI server
- Configure a real DrugBank integration and secure secret storage
- Serve the built frontend through Nginx or a platform-specific static host
