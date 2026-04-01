from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class QuoteRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    services: List[str] = []
    custom_service: Optional[str] = None
    property_type: Optional[str] = None
    area_size: Optional[str] = None
    timeline: Optional[str] = None
    city: Optional[str] = None
    zip_code: Optional[str] = None
    address: Optional[str] = None
    project_description: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

class QuoteRequestCreate(BaseModel):
    name: str
    email: str
    phone: str
    services: List[str] = []
    custom_service: Optional[str] = None
    property_type: Optional[str] = None
    area_size: Optional[str] = None
    timeline: Optional[str] = None
    city: Optional[str] = None
    zip_code: Optional[str] = None
    address: Optional[str] = None
    project_description: Optional[str] = None

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    message: str

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Báza-Bau Kft. API"}

@api_router.post("/quote-request", response_model=QuoteRequest)
async def create_quote_request(input: QuoteRequestCreate):
    quote_dict = input.model_dump()
    quote_obj = QuoteRequest(**quote_dict)
    
    doc = quote_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.quote_requests.insert_one(doc)
    return quote_obj

@api_router.get("/quote-requests", response_model=List[QuoteRequest])
async def get_quote_requests():
    quote_requests = await db.quote_requests.find({}, {"_id": 0}).to_list(1000)
    
    for request in quote_requests:
        if isinstance(request['created_at'], str):
            request['created_at'] = datetime.fromisoformat(request['created_at'])
    
    return quote_requests

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactMessage(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.contact_messages.insert_one(doc)
    return contact_obj

@api_router.get("/services")
async def get_services():
    return {
        "services": [
            {
                "id": "new-build",
                "title": "Kulcsrakész Házépítés",
                "description": "Tervezéstől az átadásig minden egy kézben. Személyre szabott otthonok, amelyek valóban az Ön igényeire épülnek.",
                "icon": "home"
            },
            {
                "id": "renovation",
                "title": "Felújítás & Átalakítás",
                "description": "Teljes körű lakásfelújítás és házátalakítás. Megőrizzük, ami értékes, megújítjuk, ami elavult.",
                "icon": "refresh"
            },
            {
                "id": "roofing",
                "title": "Tetőfelújítás",
                "description": "Tetőcsere, szigetelés, tetőtér-beépítés. Professzionális megoldások minden tetőtípushoz.",
                "icon": "roof"
            },
            {
                "id": "extension",
                "title": "Bővítés & Hozzáépítés",
                "description": "Többre van szükség? Bővítjük otthonát úgy, mintha mindig is így lett volna.",
                "icon": "expand"
            },
            {
                "id": "interior",
                "title": "Belsőépítészet",
                "description": "Gépészet, villanyszerelés, burkolás, festés - minden belső munkálat egy kivitelezővel.",
                "icon": "interior"
            },
            {
                "id": "eco",
                "title": "Energiahatékony Megoldások",
                "description": "Hőszigetelés, napelem előkészítés, passzívház elemek. Spóroljon hosszú távon.",
                "icon": "leaf"
            }
        ]
    }

@api_router.get("/references")
async def get_references():
    return {
        "references": [
            {
                "id": 1,
                "title": "Családi Ház Építése - Budaörs",
                "description": "180 m² kulcsrakész családi ház építése 8 hónap alatt. A megrendelő 3 gyermekes család volt, akik energiahatékony otthont szerettek volna. Az eredmény: A+ energetikai besorolás, 40%-kal alacsonyabb rezsiköltség.",
                "result": "8 hónap alatt kulcsrakész",
                "type": "Új építés"
            },
            {
                "id": 2,
                "title": "Teljes Lakásfelújítás - Budapest, XI. kerület",
                "description": "75 m²-es panel lakás teljes átalakítása. Új fürdőszoba, konyha, elektromos hálózat, gépészet. A tulajdonos bérbeadásra szánta - a felújítás után 35%-kal magasabb bérleti díjat ért el.",
                "result": "35%-kal magasabb bérleti díj",
                "type": "Felújítás"
            },
            {
                "id": 3,
                "title": "Tetőtér Beépítés - Szentendre",
                "description": "120 m² tetőtér beépítése meglévő családi házhoz. 2 új szoba, fürdő, tároló. A család nem akart költözni a gyerekek iskolája miatt - így kaptak 50%-kal több életteret.",
                "result": "50% több élettér költözés nélkül",
                "type": "Bővítés"
            }
        ]
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
