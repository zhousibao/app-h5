import { Link } from "react-router-dom";
import "./index.sass";

export function NotFound() {
  return (
    <div className="page not-found">
      <span className="not-found__code">404</span>
      <span className="eyebrow">Route Not Found</span>
      <h1>这个页面不存在</h1>
      <p>当前地址没有匹配到已注册的路由。</p>
      <Link className="button button--primary" to="/">
        返回菜单页
      </Link>
    </div>
  );
}
