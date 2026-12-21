import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import { useAppStore } from "../../store/use-app-store";
import "./index.sass";

const navItems = [
  { path: "/", label: "菜单" },
  ...menuItems.map((item) => ({
    path: item.path,
    label: item.eyebrow,
  })),
];

export function AppLayout() {
  const location = useLocation();
  const counter = useAppStore((state) => state.counter);
  const lastVisited = useAppStore((state) => state.lastVisited);
  const setLastVisited = useAppStore((state) => state.setLastVisited);

  useEffect(() => {
    const currentPage =
      location.pathname === "/"
        ? "菜单页"
        : (menuItems.find((item) => item.path === location.pathname)?.title ??
          "未知页面");

    setLastVisited(currentPage);
  }, [location.pathname, setLastVisited]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="返回菜单页">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>
              <strong>React Lab</strong>
              <small>Router + Zustand</small>
            </span>
          </Link>

          <nav className="nav-links" aria-label="主导航">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                className={({ isActive }) =>
                  isActive ? "nav-link is-active" : "nav-link"
                }
                end={item.path === "/"}
                to={item.path}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-status" aria-label="全局状态摘要">
            <span className="status-pill">计数 {counter}</span>
            <span className="status-pill status-pill--muted">
              最近：{lastVisited}
            </span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
