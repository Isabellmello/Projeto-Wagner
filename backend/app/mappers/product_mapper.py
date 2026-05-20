from app.models.product_model import Product
from app.schemas.product_schema import ProductDTO

class ProductMapper:

    @staticmethod
    def to_dto(product: Product):

        return ProductDTO(
            id=product.id,
            name=product.name,
            price=product.price
        )

    @staticmethod
    def to_entity(dto: ProductDTO):

        return Product(
            name=dto.name,
            price=dto.price
        )