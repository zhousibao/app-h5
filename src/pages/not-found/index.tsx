import { Link } from "react-router-dom";
import globalStyle from "../../index.module.scss";
import style from "./index.module.scss";

export function NotFound() {
  return (
    <div className={`${globalStyle.page} ${style.notFound}`}>
      <span className={style.notFoundCode}>404</span>
      <span className={globalStyle.eyebrow}>Route Not Found</span>
      <h1>这个页面不存在</h1>
      <p>当前地址没有匹配到已注册的路由。</p>
      <Link
        className={`${globalStyle.button} ${globalStyle.buttonPrimary}`}
        to="/"
      >
        返回菜单页
      </Link>
    </div>
  );
}
