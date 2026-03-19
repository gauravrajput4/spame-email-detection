from fastapi import APIRouter, Depends
from models.history_model import HistoryCreate
from routes.auth_routes import get_current_user
from database.mongodb import history_collection
from ml.predict import predict_spam
from datetime import datetime

router = APIRouter()

@router.post("/detect-spam")
async def detect_spam(request: HistoryCreate, current_user: dict = Depends(get_current_user)):
    label, confidence = predict_spam(request.email_text)
    
    history_record = {
        "user_id": current_user["id"],
        "email_text": request.email_text,
        "prediction": label,
        "confidence": confidence,
        "created_at": datetime.utcnow()
    }
    
    history_collection.insert_one(history_record)
    
    return {
        "prediction": label,
        "confidence": confidence
    }
