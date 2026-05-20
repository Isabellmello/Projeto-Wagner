from pydantic import BaseModel

class UserDTO(BaseModel):

    id: int | None = None
    name: str
    email: str

    class Config:
        orm_mode = True