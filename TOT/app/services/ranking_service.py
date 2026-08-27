from sqlalchemy.orm import Session

from app.models.country import Country


def calculate_rankings(db: Session):

    countries = db.query(Country).all()

    rankings = []

    for country in countries:

        # Current money is the base score for now.
        score = float(country.money)

        rankings.append({
            "country_id": country.id,
            "country_name": country.name,
            "money": country.money,
            "score": score
        })

    rankings.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    for position, ranking in enumerate(
        rankings,
        start=1
    ):
        ranking["rank"] = position

    return rankings