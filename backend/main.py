from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth_routes, spam_routes, history_routes

app = FastAPI(title="Spam Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router, prefix="/api/auth", tags=["Auth"])
app.include_router(spam_routes.router, prefix="/api/spam", tags=["Spam"])
app.include_router(history_routes.router, prefix="/api/user", tags=["History"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Spam Detection API"}
