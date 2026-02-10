from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base, Session


DATABASE_URL = "postgresql+psycopg2://vectoria:vectoria@localhost:5432/vectoria"


engine = create_engine(DATABASE_URL, future=True)


SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, class_=Session)


Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


