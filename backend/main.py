from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import Column, Integer, String, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel

# ----------------------------
# Database Config
# ----------------------------
DATABASE_URL = "mysql+mysqlconnector://root:Ravi%401432@localhost:3306/candidates_db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# ----------------------------
# Models
# ----------------------------
class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    phone_number = Column(String(50))
    current_status = Column(String(50))
    resume_link = Column(String(500))


# ----------------------------
# Pydantic Schemas
# ----------------------------
class CandidateCreate(BaseModel):
    name: str
    email: str
    phone_number: str | None = None
    current_status: str | None = None
    resume_link: str | None = None

    class Config:
        from_attributes = True

# ----------------------------
# FastAPI App
# ----------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Dependency
# ----------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ----------------------------
# Create DB Tables
# ----------------------------
Base.metadata.create_all(bind=engine)

# ----------------------------
# CRUD Endpoints
# ----------------------------
@app.get("/api/candidates")
def get_candidates(db: Session = Depends(get_db)):
    return db.query(Candidate).all()


@app.post("/api/candidates")
def create_candidate(candidate: CandidateCreate, db: Session = Depends(get_db)):
    db_candidate = Candidate(**candidate.dict())
    db.add(db_candidate)
    db.commit()
    db.refresh(db_candidate)
    return db_candidate


@app.put("/api/candidates/{id}")
def update_candidate(id: int, updated_candidate: CandidateCreate, db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.id == id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    # Only update allowed fields
    for key, value in updated_candidate.dict(exclude_unset=True).items():
        setattr(candidate, key, value)

    db.commit()
    db.refresh(candidate)
    return candidate



@app.delete("/api/candidates/{id}")
def delete_candidate(id: int, db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.id == id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    db.delete(candidate)
    db.commit()
    return {"message": "Candidate deleted successfully"}
