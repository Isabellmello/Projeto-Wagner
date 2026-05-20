from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.schemas.user_schema import UserDTO
from app.services.user_service import UserService

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

def get_db():

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_users(
    db: Session = Depends(get_db)
):

    return UserService.get_all(db)

@router.post("/")
def create_user(
    dto: UserDTO,
    db: Session = Depends(get_db)
):

    return UserService.create(db, dto)

@router.put("/{user_id}")
def update_user(
    user_id: int,
    dto: UserDTO,
    db: Session = Depends(get_db)
):

    return UserService.update(
        db,
        user_id,
        dto
    )

@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    UserService.delete(db, user_id)

    return {
        "message": "Usuário deletado"
    }