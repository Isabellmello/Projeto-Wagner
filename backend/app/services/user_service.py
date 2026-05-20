from sqlalchemy.orm import Session

from app.models.user_model import User
from app.schemas.user_schema import UserDTO
from app.mappers.user_mapper import UserMapper

class UserService:

    @staticmethod
    def get_all(db: Session):

        users = db.query(User).all()

        return [
            UserMapper.to_dto(user)
            for user in users
        ]

    @staticmethod
    def create(db: Session, dto: UserDTO):

        user = UserMapper.to_entity(dto)

        db.add(user)
        db.commit()
        db.refresh(user)

        return UserMapper.to_dto(user)

    @staticmethod
    def update(db: Session,
               user_id: int,
               dto: UserDTO):

        user = db.query(User)\
            .filter(User.id == user_id)\
            .first()

        user.name = dto.name
        user.email = dto.email

        db.commit()
        db.refresh(user)

        return UserMapper.to_dto(user)

    @staticmethod
    def delete(db: Session,
               user_id: int):

        user = db.query(User)\
            .filter(User.id == user_id)\
            .first()

        db.delete(user)
        db.commit()