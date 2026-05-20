from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.schemas.product_schema import ProductDTO
from app.services.product_service import ProductService

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)

def get_db():

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_products(
    db: Session = Depends(get_db)
):

    return ProductService.get_all(db)

@router.post("/")
def create_product(
    dto: ProductDTO,
    db: Session = Depends(get_db)
):

    return ProductService.create(db, dto)

@router.put("/{product_id}")
def update_product(
    product_id: int,
    dto: ProductDTO,
    db: Session = Depends(get_db)
):

    return ProductService.update(
        db,
        product_id,
        dto
    )

@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    ProductService.delete(db, product_id)

    return {
        "message": "Produto deletado"
    }