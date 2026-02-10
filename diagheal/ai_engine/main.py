from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

class PredictionRequest(BaseModel):
    # Define your input schema here
    feature1: float
    feature2: float

@app.get("/")
def read_root():
    return {"message": "AI Engine is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/predict/liver")
def predict_liver(data: PredictionRequest):
    # Load model and predict
    # result = model.predict([data.feature1, data.feature2])
    return {"prediction": "healthy", "confidence": 0.95}
