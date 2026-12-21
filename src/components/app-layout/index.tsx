import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import { useZustandDemoStore } from "../../pages/zustand-demo/store";
import style from "./index.module.scss";

const navItems = [
  { path: "/", label: "菜单" },
  ...menuItems.map((item) => ({
    path: item.path,
    label: item.eyebrow,
  })),
];

export function AppLayout() {
  const location = useLocation();
  const counter = useZustandDemoStore((state) => state.counter);
  const lastVisited = useZustandDemoStore((state) => state.lastVisited);
  const setLastVisited = useZustandDemoStore((state) => state.setLastVisited);

  useEffect(() => {
    const currentPage =
      location.pathname === "/"
        ? "菜单页"
        : (menuItems.find((item) => item.path === location.pathname)?.title ??
          "未知页面");

    setLastVisited(currentPage);
  }, [location.pathname, setLastVisited]);

  return (
    <div className={style.appShell}>
      <header className={style.appHeader}>
        <div className={style.headerInner}>
          <Link className={style.brand} to="/" aria-label="返回菜单页">
            <span className={style.brandMark} aria-hidden="true">
              R
            </span>
            <span>
              <strong>React Lab</strong>
              <small>Router + Zustand</small>
            </span>
          </Link>

          <nav className={style.navLinks} aria-label="主导航">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                className={({ isActive }) =>
                  isActive
                    ? `${style.navLink} ${style.isActive}`
                    : style.navLink
                }
                end={item.path === "/"}
                to={item.path}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={style.headerStatus} aria-label="路由状态摘要">
            <span className={style.statusPill}>计数 {counter}</span>
            <span className={`${style.statusPill} ${style.statusPillMuted}`}>
              最近：{lastVisited}
            </span>
          </div>
        </div>
      </header>

      <main className={style.appMain}>
        <Outlet />
      </main>
    </div>
  );
}
