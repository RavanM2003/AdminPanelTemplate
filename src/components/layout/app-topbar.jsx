import { useState } from "react";
import { BellRing, LogOut, Menu, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/users/confirm-dialog";
import { useAuth } from "@/context/auth-context";

export function AppTopbar({ onMobileMenu }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [query, setQuery] = useState("");

  const pageMap = {
    "/dashboard": {
      title: "Dashboard",
      description: "Bugünkü görüş axını və əməliyyat xülasəsi",
    },
    "/meetings": {
      title: "Görüşlər",
      description: "Planlaşdırılan görüşlərin tam CRUD idarəetməsi",
    },
    "/calendar": {
      title: "Təqvim",
      description: "Aylıq, həftəlik və günlük görüş planı",
    },
    "/participants": {
      title: "İştirakçılar",
      description: "İştirakçı siyahısı, rol və davamiyyət nəzarəti",
    },
    "/rooms": {
      title: "Otaqlar və məkanlar",
      description: "Məkan tutumu və rezervasiya vəziyyəti",
    },
    "/reports": {
      title: "Hesabatlar",
      description: "Görüş performansı və resurs istifadəsi analitikası",
    },
    "/notifications": {
      title: "Bildirişlər",
      description: "Reminder və schedule update axınlarının idarəsi",
    },
    "/roles": {
      title: "Rollar",
      description: "Rol və icazə səviyyələrinin idarəsi",
    },
    "/logs": {
      title: "Loglar",
      description: "Əməliyyat tarixçəsi və audit qeydləri",
    },
    "/settings": {
      title: "Ayarlar",
      description: "Scheduling qaydaları və sistem tənzimləmələri",
    },
  };

  const currentPage = pageMap[location.pathname] ?? pageMap["/dashboard"];

  const handleSearch = (event) => {
    if (event.key !== "Enter") return;

    const value = query.trim().toLowerCase();
    if (!value) return;

    const matches = [
      { terms: ["dashboard", "görüş", "bugün"], path: "/dashboard" },
      { terms: ["təqvim", "calendar", "plan"], path: "/calendar" },
      { terms: ["iştirakçı", "participant"], path: "/participants" },
      { terms: ["otaq", "məkan", "room"], path: "/rooms" },
      { terms: ["bildiriş", "notification"], path: "/notifications" },
      { terms: ["hesabat", "report"], path: "/reports" },
      { terms: ["rol", "permission"], path: "/roles" },
      { terms: ["log", "audit"], path: "/logs" },
      { terms: ["ayar", "settings", "profil"], path: "/settings" },
    ];

    const target = matches.find((item) => item.terms.some((term) => value.includes(term)));
    navigate(target?.path ?? "/meetings");
  };

  return (
    <>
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
            <Input
              className="pl-11"
              placeholder="Görüş, iştirakçı və ya məkan axtarın..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button size="icon" variant="secondary" onClick={() => navigate("/notifications")}>
            <BellRing className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-2 py-2 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <Avatar name={user?.fullName ?? "İstifadəçi"} />
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold text-slate-900">{user?.fullName ?? "İstifadəçi"}</p>
                  <p className="text-xs text-slate-500">{user?.role ?? "Admin"}</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Hesab</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigate("/settings")}>Profilim</DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/settings")}>Ayarlar</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setLogoutOpen(true)}>
                <LogOut className="h-4 w-4" />
                Çıxış et
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        </div>
      </header>
      <ConfirmDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        onConfirm={() => {
          logout();
          setLogoutOpen(false);
        }}
        title="Çıxış etmək istəyirsiniz?"
        description="Cari sessiya bağlanacaq və siz giriş səhifəsinə yönləndiriləcəksiniz."
        confirmLabel="Çıxış et"
        warningText="Sessiya bağlandıqdan sonra qorunan modullara yenidən daxil olmaq üçün hesab məlumatlarınızı daxil etməlisiniz."
      />
    </>
  );
}
