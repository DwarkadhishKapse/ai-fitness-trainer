import { Suspense } from "react";
import {
  Activity,
  Bot,
  BrainCircuit,
  LayoutDashboard,
  Salad,
  LogOut,
} from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import { AppRouteSkeleton } from "../ui/PageSkeletons";

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Workout",
    path: "/workout",
    icon: Activity,
  },
  {
    label: "Diet",
    path: "/diet",
    icon: Salad,
  },
  {
    label: "AI Trainer",
    path: "/ai-trainer",
    icon: Bot,
  },
  {
    label: "AI Diet",
    path: "/ai-diet",
    icon: BrainCircuit,
  },
];

const AppLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="flex flex-wrap items-center gap-4 border-b border-slate-800 bg-slate-950 px-4 py-4 lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col lg:flex-nowrap lg:items-stretch lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
        <div className="mr-auto lg:mr-0">
          <p className="text-sm font-semibold tracking-wide text-cyan-300">
            AI Fitness
          </p>

          <p className="mt-1 hidden text-3xl font-bold leading-tight text-white lg:block">
            Trainer Panel
          </p>
        </div>

        <nav aria-label="Main navigation" className="order-last flex w-full gap-2 overflow-x-auto pb-1 lg:order-none lg:mt-6 lg:flex-col lg:gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 lg:px-4 lg:py-3 ${
                    isActive
                      ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/10"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="lg:mt-auto lg:rounded-2xl lg:border lg:border-slate-800 lg:bg-slate-900 lg:p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="hidden min-w-0 lg:block">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name}
              </p>

              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>

            <button
              type="button"
              aria-label="Log out"
              onClick={handleLogout}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      <section className="min-h-screen bg-slate-950 p-4 sm:p-8 lg:ml-64">
        <Suspense key={pathname} fallback={<AppRouteSkeleton />}>
          <Outlet />
        </Suspense>
      </section>
    </main>
  );
};

export default AppLayout;
