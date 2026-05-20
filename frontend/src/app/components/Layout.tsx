import { Home, Users, Package, Menu } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useState } from "react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: Users, label: "Usuários", path: "/usuarios" },
  { icon: Package, label: "Produtos", path: "/produtos" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col gap-2">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-gray-100 ${
              isActive ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-700"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50">
      
      <aside className="hidden md:flex md:w-64 flex-col border-r bg-white">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">Projeto AV3</h1>
          <p className="text-sm text-gray-500 mt-1">Sistema de Gerenciamento</p>
        </div>
        <nav className="flex-1 p-4">
          <NavContent />
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-50">
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              W
            </div>
            <div>
              <p className="text-sm font-medium">Admin</p>
              <p className="text-xs text-gray-500">admin@gmail.com</p>
            </div>
          </div>
        </div>
      </aside>

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="md:hidden flex items-center justify-between p-4 border-b bg-white">
          <h1 className="text-xl font-bold text-blue-600">Projeto AV3</h1>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="p-6 border-b">
                <h1 className="text-2xl font-bold text-blue-600">Projeto Wagner</h1>
                <p className="text-sm text-gray-500 mt-1">Sistema de Gerenciamento</p>
              </div>
              <nav className="p-4">
                <NavContent />
              </nav>
            </SheetContent>
          </Sheet>
        </header>

        
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
