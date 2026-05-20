import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Mail } from "lucide-react";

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

interface User {
  id: number;
  name: string;
  email: string;
}

export function Users() {

  const [users, setUsers] = useState<User[]>([]);

  const [open, setOpen] = useState(false);

  const [editingUser, setEditingUser] =
    useState<User | null>(null);

  const [deleteUser, setDeleteUser] =
    useState<User | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  
  const fetchUsers = async () => {

    try {

      const response = await api.get("/users/");

      setUsers(response.data);

    } catch (error) {

      toast.error("Erro ao buscar usuários");
    }
  };

  
  useEffect(() => {

    fetchUsers();

  }, []);

  
  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      if (editingUser) {

        await api.put(
          `/users/${editingUser.id}`,
          {
            name: formData.name,
            email: formData.email,
          }
        );

        toast.success(
          "Usuário atualizado com sucesso!"
        );

      } else {

        await api.post("/users/", {
          name: formData.name,
          email: formData.email,
        });

        toast.success(
          "Usuário adicionado com sucesso!"
        );
      }

      
      fetchUsers();

     
      setOpen(false);

      
      setEditingUser(null);

      
      setFormData({
        name: "",
        email: "",
      });

    } catch (error) {

      toast.error(
        "Erro ao salvar usuário"
      );
    }
  };

 
  const handleEdit = (
    user: User
  ) => {

    setEditingUser(user);

    setFormData({
      name: user.name,
      email: user.email,
    });

    setOpen(true);
  };

  
  const handleDelete = async () => {

    try {

      if (deleteUser) {

        await api.delete(
          `/users/${deleteUser.id}`
        );

        fetchUsers();

        toast.success(
          "Usuário excluído com sucesso!"
        );

        setDeleteUser(null);
      }

    } catch (error) {

      toast.error(
        "Erro ao excluir usuário"
      );
    }
  };

 
  const handleOpenChange = (
    newOpen: boolean
  ) => {

    setOpen(newOpen);

    if (!newOpen) {

      setEditingUser(null);

      setFormData({
        name: "",
        email: "",
      });
    }
  };

  return (
    <div className="space-y-6">

      
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gerenciamento de Usuários
          </h1>

          <p className="text-gray-500 mt-1">
            Gerencie os usuários do sistema
          </p>
        </div>

       
        <Dialog
          open={open}
          onOpenChange={handleOpenChange}
        >

          <DialogTrigger asChild>

            <Button className="bg-blue-600 hover:bg-blue-700">

              <Plus className="h-4 w-4 mr-2" />

              Adicionar Usuário

            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>

              <DialogTitle>
                {editingUser
                  ? "Editar Usuário"
                  : "Novo Usuário"}
              </DialogTitle>

              <DialogDescription>
                {editingUser
                  ? "Atualize as informações do usuário"
                  : "Preencha os dados do novo usuário"}
              </DialogDescription>

            </DialogHeader>

            <form onSubmit={handleSubmit}>

              <div className="space-y-4 py-4">

                
                <div className="space-y-2">

                  <Label htmlFor="name">
                    Nome
                  </Label>

                  <Input
                    id="name"
                    placeholder="Digite o nome"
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

                  <Label htmlFor="email">
                    Email
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    placeholder="Digite o email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                  />

                </div>

              </div>

              <DialogFooter>

                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700"
                >

                  {editingUser
                    ? "Atualizar"
                    : "Adicionar"}

                </Button>

              </DialogFooter>

            </form>

          </DialogContent>

        </Dialog>

      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {users.map((user) => (

          <Card
            key={user.id}
            className="hover:shadow-lg transition-shadow"
          >

            <CardHeader className="pb-3">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">

                    {user.name.charAt(0)}

                  </div>

                  <div>

                    <CardTitle className="text-lg">
                      {user.name}
                    </CardTitle>

                  </div>

                </div>

              </div>

            </CardHeader>

            <CardContent className="space-y-4">

              <div className="flex items-center gap-2 text-sm text-gray-600">

                <Mail className="h-4 w-4" />

                <span>{user.email}</span>

              </div>

              
              <div className="flex gap-2 pt-2">

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(user)}
                >

                  <Edit className="h-4 w-4 mr-1" />

                  Editar

                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() =>
                    setDeleteUser(user)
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
        open={!!deleteUser}
        onOpenChange={() =>
          setDeleteUser(null)
        }
      >

        <AlertDialogContent>

          <AlertDialogHeader>

            <AlertDialogTitle>
              Confirmar Exclusão
            </AlertDialogTitle>

            <AlertDialogDescription>

              Tem certeza que deseja excluir o usuário{" "}

              <span className="font-semibold">
                {deleteUser?.name}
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