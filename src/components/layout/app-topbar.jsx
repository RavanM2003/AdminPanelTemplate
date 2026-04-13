import { Bell, LogOut, Menu, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function AppTopbar({ onMobileMenu }) {
  const navigate = useNavigate();
  const location = useLocation();

  const pageMap = {
    "/dashboard": {
      title: "İdarə paneli",
      description: "Sistem statistikası və ümumi göstəricilər",
    },
    "/users": {
      title: "İstifadəçilər",
      description: "İstifadəçilərin idarə edilməsi və nəzarəti",
    },
    "/orders": {
      title: "Sifarişlər",
      description: "Sifariş axını və ödəniş statuslarının idarəsi",
    },
    "/products": {
      title: "Məhsullar",
      description: "Kataloq, qiymət və stok məlumatları",
    },
    "/reports": {
      title: "Hesabatlar",
      description: "Analitika və performans göstəriciləri",
    },
    "/notifications": {
      title: "Bildirişlər",
      description: "Sistem və istifadəçi bildirişlərinin idarəsi",
    },
    "/roles": {
      title: "Rollar",
      description: "Rol və icazə səviyyələrinin nəzarəti",
    },
    "/logs": {
      title: "Sistem qeydləri",
      description: "Hadisə tarixçəsi və audit qeydləri",
    },
    "/settings": {
      title: "Ayarlar",
      description: "Profil, təhlükəsizlik və sistem tənzimləmələri",
    },
  };

  const currentPage = pageMap[location.pathname] ?? pageMap["/dashboard"];

  const handleLogout = () => {
    localStorage.removeItem("nova-admin-auth");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-soft lg:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Button size="icon" variant="secondary" className="lg:hidden" onClick={onMobileMenu}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="hidden min-w-0 lg:block">
            <p className="text-base font-semibold text-slate-900">{currentPage.title}</p>
            <p className="text-sm text-slate-500">{currentPage.description}</p>
          </div>
          <div className="relative hidden min-w-[280px] flex-1 md:block lg:min-w-[320px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input className="pl-11" placeholder="Axtarış..." />
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button size="icon" variant="secondary">
            <Bell className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-2 py-2 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <Avatar name="Nigar Əsədova" />
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold text-slate-900">Nigar Əsədova</p>
                  <p className="text-xs text-slate-500">Super admin</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Hesab</DropdownMenuLabel>
              <DropdownMenuItem>Profilim</DropdownMenuItem>
              <DropdownMenuItem>Ayarlar</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Çıxış et
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
