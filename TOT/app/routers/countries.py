from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.country import Country
from app.schemas.country import CountryCreate, CountryResponse

router = APIRouter(prefix="/countries", tags=["Countries"])


@router.post("/", response_model=CountryResponse)
def create_country(
    country: CountryCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(Country).filter(
        (Country.name == country.name) |
        (Country.username == country.username)
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Country name or username already exists"
        )

    new_country = Country(
        name=country.name,
        username=country.username,
        password=country.password,
        money=country.money
    )

    db.add(new_country)
    db.commit()
    db.refresh(new_country)

    return new_country


@router.get("/", response_model=list[CountryResponse])
def get_countries(db: Session = Depends(get_db)):
    return db.query(Country).all()


@router.get("/{country_id}", response_model=CountryResponse)
def get_country(country_id: int, db: Session = Depends(get_db)):
    country = db.get(Country, country_id)

    if not country:
        raise HTTPException(
            status_code=404,
            detail="Country not found"
        )

    return country