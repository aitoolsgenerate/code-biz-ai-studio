# CodeBiz AI Studio

**Tagline:** Learn Python, Build AI Tools, Grow Your Business.

CodeBiz AI Studio is an online software platform combining a browser-based Python learning environment, a template-first business marketing content and promotional image studio, social publishing workflows, and a teacher-student SaaS management system.

## Core Design Principles

- **Zero Paid API Key Requirement to Start:** Python execution runs in-browser via Pyodide (Stage 2), business copy generation includes a built-in template engine (Stage 4), and promotional graphic creation uses a client-side template designer (Stage 5). External AI APIs and Meta Graph API credentials remain strictly optional.
- **No Video Generation:** Focuses strictly on Python code education, written marketing copy, and static promotional images (1:1, 4:5, 16:9, 9:16).
- **Pakistan & International SaaS Billing Ready:** Pricing and invoicing structures support both PKR and USD.

## Project Structure

```
├── index.html                  # App metadata, SEO tags, and font imports
├── metadata.json               # AI Studio applet identity
├── package.json                # React 19 + Vite + Tailwind CSS v4 dependencies
├── backend/
│   ├── requirements.txt        # FastAPI service dependencies
│   └── app/main.py             # FastAPI modular API starter
└── src/
    ├── index.css               # Global Tailwind v4 configuration & palette tokens
    ├── types/platform.ts       # Shared TypeScript domain contracts
    ├── data/platformCatalog.ts # Course tracks, pricing tiers, 13-module registry
    ├── components/
    │   ├── public/             # Public website (Home, About, Features, Courses, Pricing, Contact, Auth)
    │   └── workspace/          # Connected SaaS dashboard shell with 13 navigation modules
    └── App.tsx                 # Root router connecting Public Website & SaaS Workspace
```

## Local Development

### Frontend (React + Vite)
```bash
npm install
npm run dev
```
The frontend runs on `http://localhost:3000`.

### Optional Backend (Python + FastAPI)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## 10-Stage Build Roadmap

1. **Stage 1 (Completed):** Project architecture, public website, and connected 13-module SaaS workspace shell.
2. **Stage 2:** Browser-sandboxed Python Studio & online code editor (Pyodide).
3. **Stage 3:** Python learning curriculum, quizzes, certificates, and Teacher/Student dashboards.
4. **Stage 4:** AI Business Studio (10-field intake + template engine + optional external AI).
5. **Stage 5:** Promotional Image Designer (1:1, 4:5, 16:9, 9:16 PNG/JPG export).
6. **Stage 6:** Social Media Manager (optional Meta OAuth & Graph API).
7. **Stage 7:** Authentication & persistent database integration.
8. **Stage 8:** Subscription billing & Owner Admin Control Panel.
9. **Stage 9:** GitHub Actions & deployment workflows.
10. **Stage 10:** End-to-end testing & production polish.
