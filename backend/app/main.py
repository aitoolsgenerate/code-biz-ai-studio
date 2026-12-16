from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(
    title="CodeBiz AI Studio API",
    description="Modular backend architecture for Python learning, business content templates, and SaaS billing.",
    version="0.1.0",
)

allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {
        "service": "codebiz-ai-studio",
        "stage": 1,
        "status": "ready",
        "external_ai_required": False,
    }


@app.get("/api/platform/summary")
def platform_summary():
    return {
        "name": "CodeBiz AI Studio",
        "tagline": "Learn Python, Build AI Tools, Grow Your Business.",
        "supported_currencies": ["PKR", "USD"],
        "video_generation": False,
        "browser_python_runtime": "pyodide",
    }
