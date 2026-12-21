import { Link, NavLink, Outlet } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import style from "./index.module.scss";

const navItems = [
  { path: "/", label: "菜单" },
  ...menuItems.map((item) => ({
    path: item.path,
    label: item.eyebrow,
  })),
];

export function AppLayout() {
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
        </div>
      </header>

      <main className={style.appMain}>
        <Outlet />
      </main>
    </div>
  );
}
