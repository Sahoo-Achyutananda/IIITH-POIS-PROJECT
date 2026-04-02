from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.prg import router as prg_router


app = FastAPI(title="Minicrypt PA1 Backend")

# CORS is enabled so the React frontend can call this API from another origin.
app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


@app.get("/health")
def health_check():
	return {"status": "ok"}


app.include_router(prg_router, prefix="/api", tags=["PRG"])
