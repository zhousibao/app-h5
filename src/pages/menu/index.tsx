import { useNavigate } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import type { MenuAccent } from "../../data/menu-items";
import globalStyle from "../../index.module.scss";
import style from "./index.module.scss";

const accentClassNames: Record<MenuAccent, string> = {
  violet: style.menuCardViolet,
  teal: style.menuCardTeal,
  amber: style.menuCardAmber,
};

export function Menu() {
  const navigate = useNavigate();

  return (
    <div className={globalStyle.page}>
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
