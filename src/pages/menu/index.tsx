import { useNavigate } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import type { MenuAccent } from "../../data/menu-items";
import globalStyle from "../../index.module.scss";
import { useZustandDemoStore } from "../zustand-demo/store";
import style from "./index.module.scss";

const accentClassNames: Record<MenuAccent, string> = {
  violet: style.menuCardViolet,
  teal: style.menuCardTeal,
  amber: style.menuCardAmber,
};

export function Menu() {
  const navigate = useNavigate();
  const counter = useZustandDemoStore((state) => state.counter);

  return (
    <div className={globalStyle.page}>
      <section className={style.menuHero}>
        <div className={style.menuHeroCopy}>
          <span className={globalStyle.eyebrow}>Frontend Playground</span>
          <h1>选择要进入的页面</h1>
          <p>
            路由已接入 <code>react-router-dom</code>，各页面通过独立的{" "}
            <code>Zustand store</code> 管理状态。点击下方按钮开始体验。
          </p>
          <div className={style.heroBadges}>
            <span className={style.liveBadge}>
              <span className={style.liveDot} aria-hidden="true" />
              路由运行中
            </span>
            <span className={style.counterBadge}>Zustand 计数：{counter}</span>
          </div>
        </div>

        <div className={style.menuHeroPanel} aria-hidden="true">
          <div className={`${style.routeNode} ${style.routeNodeTop}`}>
            <span>/</span>
            <strong>菜单</strong>
          </div>
          <div className={style.routeLine} />
          <div className={style.routeNode}>
            <span>/zustand</span>
            <strong>Store</strong>
          </div>
          <div className={style.routeNode}>
            <span>/lifecycle</span>
            <strong>Lifecycle</strong>
          </div>
          <div className={style.routeNode}>
            <span>/about</span>
            <strong>About</strong>
          </div>
        </div>
      </section>

      <section aria-labelledby="menu-list-title">
        <div className={style.sectionHeading}>
          <div>
            <span className={globalStyle.eyebrow}>Routes</span>
            <h2 id="menu-list-title">页面入口</h2>
          </div>
          <span className={style.sectionMeta}>{menuItems.length} 个路由</span>
        </div>

        <div className={style.menuGrid}>
          {menuItems.map((item) => (
            <article
              className={`${style.menuCard} ${accentClassNames[item.accent]}`}
              key={item.path}
            >
              <div className={style.menuCardTop}>
                <span className={style.menuCardIndex}>{item.index}</span>
                <span className={style.menuCardEyebrow}>{item.eyebrow}</span>
              </div>
              <div className={style.menuCardBody}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className={style.menuCardPath}>{item.path}</span>
              </div>
              <button
                className={`${globalStyle.button} ${globalStyle.buttonPrimary} ${style.menuCardButton}`}
                type="button"
                onClick={() => navigate(item.path)}
              >
                进入页面
                <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
