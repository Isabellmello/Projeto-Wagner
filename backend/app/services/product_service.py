from sqlalchemy.orm import Session

from app.models.product_model import Product
from app.schemas.product_schema import ProductDTO
from app.mappers.product_mapper import ProductMapper

class ProductService:

    @staticmethod
    def get_all(db: Session):

        products = db.query(Product).all()

        return [
            ProductMapper.to_dto(product)
            for product in products
        ]

    @staticmethod
    def create(db: Session, dto: ProductDTO):

        product = ProductMapper.to_entity(dto)

        db.add(product)
        db.commit()
        db.refresh(product)

        return ProductMapper.to_dto(product)

    @staticmethod
    def update(db: Session,
               product_id: int,
               dto: ProductDTO):

        product = db.query(Product)\
            .filter(Product.id == product_id)\
            .first()

        product.name = dto.name
        product.price = dto.price

        db.commit()
        db.refresh(product)

        return ProductMapper.to_dto(product)

    @staticmethod
    def delete(db: Session,
               product_id: int):

        product = db.query(Product)\
            .filter(Product.id == product_id)\
            .first()

        db.delete(product)
        db.commit()