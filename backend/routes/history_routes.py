from fastapi import APIRouter, Depends, HTTPException
from routes.auth_routes import get_current_user
from database.mongodb import history_collection
from bson import ObjectId

router = APIRouter()

@router.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    records = history_collection.find({"user_id": current_user["id"]}).sort("created_at", -1)
    result = []
    for record in records:
        result.append({
            "id": str(record["_id"]),
            "email_text": record["email_text"],
            "prediction": record["prediction"],
            "confidence": record["confidence"],
            "created_at": record["created_at"]
        })
    return result

@router.delete("/history/{record_id}")
async def delete_history(record_id: str, current_user: dict = Depends(get_current_user)):
    result = history_collection.delete_one({"_id": ObjectId(record_id), "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Record not found")
    return {"message": "Record deleted successfully"}
