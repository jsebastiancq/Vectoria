from pydantic import BaseModel
from typing import List, Optional

class Recommendation(BaseModel):
    id: str
    type: str  # 'maintenance', 'operation', 'safety'
    title: str
    description: str
    priority: str  # 'high', 'medium', 'low'

class Alert(BaseModel):
    id: str
    level: str  # 'critical', 'warning', 'info'
    message: str
    timestamp: str

class MileageLog(BaseModel):
    date: str  # YYYY-MM-DD
    kilometers: int

class MaintenanceLog(BaseModel):
    date: str  # YYYY-MM-DD
    description: str

class VehicleBase(BaseModel):
    plate: str
    brand: str
    model: str
    year: int
    vin: Optional[str] = None
    engine_number: Optional[str] = None
    photo_url: Optional[str] = None
    
    # ISO 14224 / Fleet specific fields
    manufacturer: str
    vehicle_type: str  # 'sedan', 'truck', 'pickup', 'utility'
    
    # Critical expirations
    soat_expiration: str  # YYYY-MM-DD
    tecnicomecanica_expiration: str  # YYYY-MM-DD
    
    status: str = "operational"  # 'operational', 'maintenance', 'out_of_service'
    
    mileage_history: List[MileageLog] = []
    maintenance_history: List[MaintenanceLog] = []

class VehicleCreate(VehicleBase):
    pass

class Vehicle(VehicleBase):
    id: str
    created_at: str

class AnalysisResult(BaseModel):
    filename: str
    recommendations: List[Recommendation]
    alerts: List[Alert]
    summary: str
