import app.models
from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.routers import resources
from app.routers import countries, resources, inventory
from app.routers import (
    countries,
    resources,
    inventory,
    import_objectives
)
from app.routers import rounds
from app.routers import trades



from app.database import get_db
from app.routers import countries
from app.routers import crises
from app.routers import rankings
from app.routers import game
from app.routers import auth
from app.routers import users
from app.routers import country_portal
from app.routers import trading_center
from app.routers import trade_confirmation
from app.routers import admin_dashboard
from app.routers import objectives
from app.routers import rankings

app = FastAPI(title="Trade of Titans")

app.include_router(countries.router)
app.include_router(resources.router)
app.include_router(inventory.router)
app.include_router(import_objectives.router)
app.include_router(rounds.router)
app.include_router(trades.router)
app.include_router(crises.router)
app.include_router(rankings.router)
app.include_router(game.router)
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(country_portal.router)
app.include_router(trading_center.router)
app.include_router(
    trade_confirmation.router
)
app.include_router(
    admin_dashboard.router
)
app.include_router(objectives.router)


@app.get("/")
def root():
    return {"message": "Trade of Titans backend is running"}


@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    result = db.execute(text("SELECT 1"))
    return {"database": result.scalar()}