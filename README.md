# macOS / Linux Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env

cd frontend
npm install
cp .env.example .env
```

# macOS / Linux Run

```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload
curl -X POST http://127.0.0.1:8000/ingest

cd frontend
npm run dev
```

# Windows Setup

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env

cd frontend
npm install
copy .env.example .env
```

# Windows Run

```powershell
cd backend
.venv\Scripts\activate
uvicorn main:app --reload
Invoke-WebRequest -Method POST http://127.0.0.1:8000/ingest

cd frontend
npm run dev
```
