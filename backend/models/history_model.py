from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class HistoryCreate(BaseModel):
    email_text: str

class HistoryResponse(BaseModel):
    id: str
    user_id: str
    email_text: str
    prediction: str
    confidence: float
    created_at: datetime
