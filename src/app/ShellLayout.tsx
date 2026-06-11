import { Outlet, Link, useLocation } from "react-router-dom";
import { routes } from "./routes";
import { ModalRouter } from "../components/modals/ModalRouter";

export default function ShellLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-900">
      <nav className="bg-gradient-to-r from-slate-800 to-slate-900 shadow-xl border-b border-blue-500/20">
        <div className=" px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-3">
              <img src="/dell_technologies-logo.png" alt="Dell Technologies" className="h-16 w-auto" />
              <span className="text-xl font-bold text-white">Food Manufacturing CCOC</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside className="w-64 bg-slate-800 shadow-xl min-h-[calc(100vh-5rem)] border-r border-blue-500/20 flex flex-col">
          <nav className="p-4 space-y-1 flex-1">
            {routes.filter(route => route.showInSidebar !== false).map((route) => {
              const isActive = location.pathname === route.path;
              return (
                <Link
                  key={route.path}
                  to={route.path}
                  className={`block px-4 py-3 rounded-lg font-medium transition-all ${
                    isActive ? "bg-blue-600 text-white shadow-lg" : "text-slate-200 hover:bg-slate-700 hover:text-white"
                  }`}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>

          {/* Powered by Astrikos */}
          <div className="p-4 border-t border-blue-500/20 flex items-center gap-2">
            <span className="text-xs text-slate-400">Powered by</span>
            <img src="/Astrikos Logo Transparent perfect.png" alt="Astrikos" className="h-5 w-auto" />
          </div>
        </aside>

        <main className="flex-1 p-6 bg-slate-900">
          <div className="max-w-10xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <ModalRouter />
    </div>
  );
}
