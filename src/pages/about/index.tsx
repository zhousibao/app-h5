import { Link } from "react-router-dom";
import globalStyle from "../../index.module.scss";
import style from "./index.module.scss";

const stackItems = [
  {
    name: "React Router",
    detail: "使用 BrowserRouter 与嵌套路由提供统一导航布局。",
  },
  {
    name: "Zustand",
    detail: "使用单一全局 store 共享计数器与最近访问页面。",
  },
  {
    name: "TypeScript",
    detail: "所有新增页面、store 与数据结构均提供明确类型。",
  },
];

export function About() {
  return (
    <div className={globalStyle.page}>
      <div className={globalStyle.pageHeading}>
        <div>
          <span className={globalStyle.eyebrow}>About</span>
          <h1>项目说明</h1>
          <p>当前示例聚焦于路由组织、全局状态共享和 React 生命周期观察。</p>
        </div>
        <Link className={globalStyle.backLink} to="/">
          ← 返回菜单
        </Link>
      </div>

      <section className={style.aboutLayout}>
        <div className={style.aboutIntro}>
          <span className={globalStyle.eyebrow}>Architecture</span>
          <h2>清晰的示例结构</h2>
          <p>
            页面通过统一布局共享导航和全局状态。菜单页只负责入口分发，每个功能页面保持独立，
            便于继续扩展新的路由。
          </p>
          <div className={style.routeMap}>
            <code>/</code>
            <span>→</span>
            <code>/zustand</code>
            <span>·</span>
            <code>/lifecycle</code>
            <span>·</span>
            <code>/about</code>
          </div>
        </div>

        <div className={style.stackList}>
          {stackItems.map((item, index) => (
            <article className={style.stackItem} key={item.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
