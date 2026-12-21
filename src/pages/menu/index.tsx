import { useNavigate } from "react-router-dom";
import { menuItems } from "../../data/menu-items";
import { useAppStore } from "../../store/use-app-store";
import "./index.sass";

export function Menu() {
  const navigate = useNavigate();
  const counter = useAppStore((state) => state.counter);

  return (
    <div className="page page--menu">
      <section className="menu-hero">
        <div className="menu-hero__copy">
          <span className="eyebrow">Frontend Playground</span>
          <h1>选择要进入的页面</h1>
          <p>
            路由已接入 <code>react-router-dom</code>，全局状态由{" "}
            <code>zustand</code> 管理。点击下方按钮开始体验。
          </p>
          <div className="hero-badges">
            <span className="live-badge">
              <span className="live-dot" aria-hidden="true" />
              路由运行中
            </span>
            <span className="counter-badge">Zustand 计数：{counter}</span>
          </div>
        </div>

        <div className="menu-hero__panel" aria-hidden="true">
          <div className="route-node route-node--top">
            <span>/</span>
            <strong>菜单</strong>
          </div>
          <div className="route-line" />
          <div className="route-node">
            <span>/zustand</span>
            <strong>Store</strong>
          </div>
          <div className="route-node">
            <span>/lifecycle</span>
            <strong>Lifecycle</strong>
          </div>
          <div className="route-node">
            <span>/about</span>
            <strong>About</strong>
          </div>
        </div>
      </section>

      <section aria-labelledby="menu-list-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Routes</span>
            <h2 id="menu-list-title">页面入口</h2>
          </div>
          <span className="section-meta">{menuItems.length} 个路由</span>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <article
              className={`menu-card menu-card--${item.accent}`}
              key={item.path}
            >
              <div className="menu-card__top">
                <span className="menu-card__index">{item.index}</span>
                <span className="menu-card__eyebrow">{item.eyebrow}</span>
              </div>
              <div className="menu-card__body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="menu-card__path">{item.path}</span>
              </div>
              <button
                className="button button--primary menu-card__button"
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
