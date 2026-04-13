import { motion } from "framer-motion";
import { BarChart3, BellRing, BriefcaseBusiness, CalendarDays, ChevronLeft, ClipboardList, LayoutDashboard, MapPinned, PanelLeft, Settings2, ShieldCheck, UsersRound, X } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { navGroups } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const icons = { LayoutDashboard, BriefcaseBusiness, CalendarDays, UsersRound, MapPinned, BarChart3, BellRing, ShieldCheck, ClipboardList, Settings2 };

export function AppSidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();

  return (
    <>
      <div className={cn("fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm lg:hidden", mobileOpen ? "block" : "hidden")} onClick={() => setMobileOpen(false)} />
      <motion.aside
        animate={{ width: collapsed ? 98 : 292 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed inset-y-0 left-0 z-50 hidden flex-col border-r border-slate-200/80 bg-white px-4 py-5 lg:flex",
        )}
      >
        <SidebarBody collapsed={collapsed} setCollapsed={setCollapsed} onFooterAction={() => navigate("/calendar")} />
      </motion.aside>
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: mobileOpen ? 0 : "-100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r border-slate-200 bg-white p-4 shadow-float lg:hidden"
      >
        <div className="mb-4 flex items-center justify-between">
          <Brand collapsed={false} />
          <Button size="icon" variant="ghost" onClick={() => setMobileOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <SidebarNav collapsed={false} />
      </motion.aside>
      <div className={cn("hidden shrink-0 lg:block", collapsed ? "w-[122px]" : "w-[316px]")} />
    </>
  );
}

function SidebarBody({ collapsed, setCollapsed, onFooterAction }) {
  return (
    <>
      <div className="mb-8 flex items-center justify-between px-1">
        <Brand collapsed={collapsed} />
        <Button size="icon" variant="ghost" onClick={() => setCollapsed((value) => !value)} className="hidden lg:inline-flex">
          {collapsed ? <PanelLeft className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>
      <SidebarNav collapsed={collapsed} />
      <div className={cn("mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4", collapsed && "px-2")}>
        <div className={cn("space-y-2", collapsed && "text-center")}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Sistem</p>
          {!collapsed ? (
            <>
              <h4 className="text-sm font-semibold text-slate-900">Görüş mərkəzi</h4>
              <p className="text-xs leading-5 text-slate-500">Bu günün görüş axını, təsdiqlər və otaq istifadəsi üçün sürətli əməliyyat sahəsi.</p>
              <Button variant="secondary" className="mt-2 w-full" onClick={onFooterAction}>Bugünkü plan</Button>
            </>
          ) : (
            <Button size="icon" variant="secondary" className="mx-auto mt-2" onClick={onFooterAction}>+</Button>
          )}
        </div>
      </div>
    </>
  );
}

function Brand({ collapsed }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-base font-semibold text-white">
        M
      </div>
      {!collapsed ? (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Meeting Admin</p>
          <h2 className="text-lg font-semibold tracking-[-0.03em] text-slate-950">MeetFlow Panel</h2>
        </div>
      ) : null}
    </div>
  );
}

function SidebarNav({ collapsed }) {
  return (
    <div className="space-y-6">
      {navGroups.map((group) => (
        <div key={group.label}>
          {!collapsed ? <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{group.label}</p> : null}
          <div className="space-y-1.5">
            {group.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900",
                      isActive && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary",
                      collapsed && "justify-center px-0",
                    )
                  }
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed ? <span>{item.title}</span> : null}
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
