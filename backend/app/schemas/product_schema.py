from pydantic import BaseModel

class ProductDTO(BaseModel):

    id: int | None = None
    name: str
    price: float

    class Config:
        orm_mode = True