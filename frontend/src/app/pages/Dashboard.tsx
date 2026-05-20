import { useEffect, useState } from "react";

import {
  Users,
  Package,
  TrendingUp,
  Activity,
} from "lucide-react";

import api from "../../services/api";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

export function Dashboard() {

  const [users, setUsers] =
    useState<User[]>([]);

  const [products, setProducts] =
    useState<Product[]>([]);

  
  const fetchData = async () => {

    try {

      const usersResponse =
        await api.get("/users/");

      const productsResponse =
        await api.get("/products/");

      setUsers(usersResponse.data);

      setProducts(productsResponse.data);

    } catch (error) {

      console.error(
        "Erro ao buscar dados"
      );
    }
  };

  
  useEffect(() => {

    fetchData();

  }, []);

  
  const totalProductsValue =
    products.reduce(
      (total, product) =>
        total + product.price,
      0
    );

  
  const stats = [
    {
      title: "Total de Usuários",
      value: users.length,
      icon: Users,
      color: "blue",
    },
    {
      title: "Total de Produtos",
      value: products.length,
      icon: Package,
      color: "green",
    },
    {
      title: "Valor Total",
      value: totalProductsValue.toLocaleString(
        "pt-BR",
        {
          style: "currency",
          currency: "BRL",
        }
      ),
      icon: TrendingUp,
      color: "purple",
    },
    {
      title: "Sistema Ativo",
      value: "Online",
      icon: Activity,
      color: "orange",
    },
  ];

  return (
    <div className="space-y-6">

      
      <div>

        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Bem-vindo ao Projeto AV3
        </p>

      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (

            <Card
              key={stat.title}
              className="hover:shadow-lg transition-shadow"
            >

              <CardHeader className="flex flex-row items-center justify-between pb-2">

                <CardTitle className="text-sm font-medium text-gray-600">

                  {stat.title}

                </CardTitle>

                <div
                  className={`
                    p-2 rounded-lg
                    ${
                      stat.color === "blue"
                        ? "bg-blue-100"
                        : stat.color === "green"
                        ? "bg-green-100"
                        : stat.color === "purple"
                        ? "bg-purple-100"
                        : "bg-orange-100"
                    }
                  `}
                >

                  <Icon
                    className={`
                      h-5 w-5
                      ${
                        stat.color === "blue"
                          ? "text-blue-600"
                          : stat.color === "green"
                          ? "text-green-600"
                          : stat.color === "purple"
                          ? "text-purple-600"
                          : "text-orange-600"
                      }
                    `}
                  />

                </div>

              </CardHeader>

              <CardContent>

                <div className="text-3xl font-bold text-gray-900">

                  {stat.value}

                </div>

              </CardContent>

            </Card>
          );
        })}

      </div>

      
      <Card>

        <CardHeader>

          <CardTitle className="text-xl">
            Usuários Recentes
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="space-y-4">

            {users.slice(0, 5).map((user) => (

              <div
                key={user.id}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >

                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold flex-shrink-0">

                  {user.name.charAt(0)}

                </div>

                <div className="flex-1">

                  <p className="text-sm text-gray-900">

                    <span className="font-semibold">
                      {user.name}
                    </span>

                  </p>

                  <p className="text-xs text-gray-500 mt-1">

                    {user.email}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

      
      <Card>

        <CardHeader>

          <CardTitle className="text-xl">
            Produtos Recentes
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="space-y-4">

            {products.slice(0, 5).map((product) => (

              <div
                key={product.id}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >

                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600">

                  <Package className="h-5 w-5" />

                </div>

                <div className="flex-1">

                  <p className="text-sm font-semibold text-gray-900">

                    {product.name}

                  </p>

                  <p className="text-xs text-gray-500 mt-1">

                    {product.price.toLocaleString(
                      "pt-BR",
                      {
                        style: "currency",
                        currency: "BRL",
                      }
                    )}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

    </div>
  );
}