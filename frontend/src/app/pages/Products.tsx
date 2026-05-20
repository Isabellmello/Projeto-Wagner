import { useEffect, useState } from "react";

import {
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Package,
} from "lucide-react";

import api from "../../services/api";

import { Button } from "../components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

import { Input } from "../components/ui/input";

import { Label } from "../components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  price: number;
}

export function Products() {

  const [products, setProducts] =
    useState<Product[]>([]);

  const [open, setOpen] =
    useState(false);

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [deleteProduct, setDeleteProduct] =
    useState<Product | null>(null);

  const [formData, setFormData] =
    useState({
      name: "",
      price: "",
    });

  
  const fetchProducts = async () => {

    try {

      const response =
        await api.get("/products/");

      setProducts(response.data);

    } catch (error) {

      toast.error(
        "Erro ao buscar produtos"
      );
    }
  };

  
  useEffect(() => {

    fetchProducts();

  }, []);

  
  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      const price =
        parseFloat(formData.price);

      if (editingProduct) {

        await api.put(
          `/products/${editingProduct.id}`,
          {
            name: formData.name,
            price,
          }
        );

        toast.success(
          "Produto atualizado com sucesso!"
        );

      } else {

        await api.post(
          "/products/",
          {
            name: formData.name,
            price,
          }
        );

        toast.success(
          "Produto adicionado com sucesso!"
        );
      }

      
      fetchProducts();

      
      setOpen(false);

     
      setEditingProduct(null);

      
      setFormData({
        name: "",
        price: "",
      });

    } catch (error) {

      toast.error(
        "Erro ao salvar produto"
      );
    }
  };

 
  const handleEdit = (
    product: Product
  ) => {

    setEditingProduct(product);

    setFormData({
      name: product.name,
      price: product.price.toString(),
    });

    setOpen(true);
  };

  
  const handleDelete = async () => {

    try {

      if (deleteProduct) {

        await api.delete(
          `/products/${deleteProduct.id}`
        );

        fetchProducts();

        toast.success(
          "Produto excluído com sucesso!"
        );

        setDeleteProduct(null);
      }

    } catch (error) {

      toast.error(
        "Erro ao excluir produto"
      );
    }
  };

 
  const handleOpenChange = (
    newOpen: boolean
  ) => {

    setOpen(newOpen);

    if (!newOpen) {

      setEditingProduct(null);

      setFormData({
        name: "",
        price: "",
      });
    }
  };

  return (
    <div className="space-y-6">

    
      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            Gerenciamento de Produtos
          </h1>

          <p className="text-gray-500 mt-1">
            Gerencie o catálogo de produtos
          </p>

        </div>

        
        <Dialog
          open={open}
          onOpenChange={handleOpenChange}
        >

          <DialogTrigger asChild>

            <Button className="bg-green-600 hover:bg-green-700">

              <Plus className="h-4 w-4 mr-2" />

              Adicionar Produto

            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>

              <DialogTitle>

                {editingProduct
                  ? "Editar Produto"
                  : "Novo Produto"}

              </DialogTitle>

              <DialogDescription>

                {editingProduct
                  ? "Atualize as informações do produto"
                  : "Preencha os dados do novo produto"}

              </DialogDescription>

            </DialogHeader>

            <form onSubmit={handleSubmit}>

              <div className="space-y-4 py-4">

                {/* Nome */}
                <div className="space-y-2">

                  <Label htmlFor="name">
                    Nome do Produto
                  </Label>

                  <Input
                    id="name"
                    placeholder="Digite o nome do produto"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                  />

                </div>

                
                <div className="space-y-2">

                  <Label htmlFor="price">
                    Preço
                  </Label>

                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: e.target.value,
                      })
                    }
                    required
                  />

                </div>

              </div>

              <DialogFooter>

                <Button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700"
                >

                  {editingProduct
                    ? "Atualizar"
                    : "Adicionar"}

                </Button>

              </DialogFooter>

            </form>

          </DialogContent>

        </Dialog>

      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.map((product) => (

          <Card
            key={product.id}
            className="hover:shadow-lg transition-shadow"
          >

            <CardHeader className="pb-3">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600">

                    <Package className="h-6 w-6" />

                  </div>

                  <div>

                    <CardTitle className="text-lg">
                      {product.name}
                    </CardTitle>

                  </div>

                </div>

              </div>

            </CardHeader>

            <CardContent className="space-y-4">

             
              <div className="flex items-center gap-2">

                <DollarSign className="h-5 w-5 text-green-600" />

                <span className="text-2xl font-bold text-gray-900">

                  {product.price.toLocaleString(
                    "pt-BR",
                    {
                      style: "currency",
                      currency: "BRL",
                    }
                  )}

                </span>

              </div>

              
              <div className="flex gap-2 pt-2">

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() =>
                    handleEdit(product)
                  }
                >

                  <Edit className="h-4 w-4 mr-1" />

                  Editar

                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() =>
                    setDeleteProduct(product)
                  }
                >

                  <Trash2 className="h-4 w-4 mr-1" />

                  Excluir

                </Button>

              </div>

            </CardContent>

          </Card>

        ))}

      </div>

      
      <AlertDialog
        open={!!deleteProduct}
        onOpenChange={() =>
          setDeleteProduct(null)
        }
      >

        <AlertDialogContent>

          <AlertDialogHeader>

            <AlertDialogTitle>
              Confirmar Exclusão
            </AlertDialogTitle>

            <AlertDialogDescription>

              Tem certeza que deseja excluir o produto{" "}

              <span className="font-semibold">
                {deleteProduct?.name}
              </span>

              ? Esta ação não pode ser desfeita.

            </AlertDialogDescription>

          </AlertDialogHeader>

          <AlertDialogFooter>

            <AlertDialogCancel>
              Cancelar
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >

              Excluir

            </AlertDialogAction>

          </AlertDialogFooter>

        </AlertDialogContent>

      </AlertDialog>

    </div>
  );
}