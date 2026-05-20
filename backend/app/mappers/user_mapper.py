from app.models.user_model import User
from app.schemas.user_schema import UserDTO

class UserMapper:

    @staticmethod
    def to_dto(user: User):

        return UserDTO(
            id=user.id,
            name=user.name,
            email=user.email
        )

    @staticmethod
    def to_entity(dto: UserDTO):

        return User(
            name=dto.name,
            email=dto.email
        )