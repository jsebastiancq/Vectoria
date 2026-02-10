from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import random
import shutil
import os
from datetime import datetime

from .database import Base, engine
from .services.analysis_engine import AnalysisEngine
from .schemas import Vehicle, VehicleCreate, AnalysisResult, Recommendation, Alert, MileageLog, MaintenanceLog

try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Warning: Could not connect to database. Starting in offline mode. Error: {e}")


app = FastAPI(title="VectorIA API", version="0.1.0")

# Ensure upload directory exists
UPLOAD_DIR = "app/uploads/vehicles"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Mount static files
app.mount("/uploads", StaticFiles(directory="app/uploads"), name="uploads")

analysis_engine = AnalysisEngine()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for demo purposes (since DB is offline)
vehicles_db: List[Vehicle] = [
    Vehicle(
        id="veh-001",
        plate="ABC-123",
        brand="Toyota",
        model="Hilux",
        year=2023,
        manufacturer="Toyota Motor Corp",
        vehicle_type="pickup",
        soat_expiration="2026-06-15",
        tecnicomecanica_expiration="2026-06-15",
        status="operational",
        created_at="2025-01-01T10:00:00Z"
    ),
    Vehicle(
        id="veh-002",
        plate="XYZ-789",
        brand="Renault",
        model="Duster",
        year=2022,
        manufacturer="Renault",
        vehicle_type="utility",
        soat_expiration="2025-03-01",  # Soon to expire
        tecnicomecanica_expiration="2025-03-01",
        status="operational",
        created_at="2025-01-01T10:00:00Z"
    )
]

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.get("/api/vehicles", response_model=List[Vehicle])
async def get_vehicles():
    return vehicles_db

@app.post("/api/vehicles", response_model=Vehicle)
async def create_vehicle(vehicle: VehicleCreate):
    new_vehicle = Vehicle(
        id=f"veh-{random.randint(100, 999)}",
        created_at=datetime.now().isoformat(),
        **vehicle.dict()
    )
    vehicles_db.append(new_vehicle)
    return new_vehicle

@app.post("/api/vehicles/{vehicle_id}/mileage", response_model=Vehicle)
async def add_mileage_log(vehicle_id: str, log: MileageLog):
    for vehicle in vehicles_db:
        if vehicle.id == vehicle_id:
            vehicle.mileage_history.append(log)
            # Sort by date descending
            vehicle.mileage_history.sort(key=lambda x: x.date, reverse=True)
            return vehicle
    return None

@app.post("/api/vehicles/{vehicle_id}/maintenance", response_model=Vehicle)
async def add_maintenance_log(vehicle_id: str, log: MaintenanceLog):
    for vehicle in vehicles_db:
        if vehicle.id == vehicle_id:
            vehicle.maintenance_history.append(log)
            # Sort by date descending
            vehicle.maintenance_history.sort(key=lambda x: x.date, reverse=True)
            return vehicle
    return None

@app.post("/api/upload/vehicle-photo")
async def upload_vehicle_photo(file: UploadFile = File(...)):
    # Create unique filename to avoid overwrites
    file_extension = os.path.splitext(file.filename)[1]
    unique_filename = f"{datetime.now().strftime('%Y%m%d%H%M%S')}_{random.randint(1000, 9999)}{file_extension}"
    file_location = f"{UPLOAD_DIR}/{unique_filename}"
    
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Return the URL
    return {"url": f"http://localhost:8000/uploads/vehicles/{unique_filename}"}

@app.post("/api/analyze", response_model=AnalysisResult)
async def analyze_document(file: UploadFile = File(...)):
    # Read file content
    content = await file.read()
    
    # Process through the Intelligent Analysis Engine (RAG)
    result = await analysis_engine.analyze_upload(content, file.filename)
    
    return AnalysisResult(
        filename=file.filename,
        recommendations=result["recommendations"],
        alerts=result["alerts"],
        summary=result["summary"]
    )
