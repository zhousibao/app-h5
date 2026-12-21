import { Link } from "react-router-dom";
import { useAppStore } from "../../store/use-app-store";
import "./index.sass";

export function ZustandDemo() {
  const counter = useAppStore((state) => state.counter);
  const increment = useAppStore((state) => state.increment);
  const decrement = useAppStore((state) => state.decrement);
  const reset = useAppStore((state) => state.reset);
  const lastVisited = useAppStore((state) => state.lastVisited);

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Store Playground</span>
          <h1>Zustand 状态管理</h1>
          <p>当前值保存在全局 store 中，离开该页面后再次返回仍会保留。</p>
        </div>
        <Link className="back-link" to="/">
          ← 返回菜单
        </Link>
      </div>

      <div className="zustand-layout">
        <section className="panel counter-panel" aria-label="全局计数器">
          <span className="panel-label">Global Counter</span>
          <output className="counter-value" aria-live="polite">
            {counter}
          </output>
          <p className="counter-caption">所有页面读取的是同一个 store 实例</p>

          <div className="button-row button-row--center">
            <button
              className="button button--secondary"
              type="button"
              onClick={decrement}
            >
              − 减少
            </button>
            <button
              className="button button--primary"
              type="button"
              onClick={increment}
            >
              + 增加
            </button>
            <button
              className="button button--ghost"
              type="button"
              onClick={reset}
            >
              重置
            </button>
          </div>
        </section>

        <aside className="panel store-info">
          <div>
            <span className="panel-label">Store Snapshot</span>
            <h2>共享状态说明</h2>
          </div>
          <dl className="store-facts">
            <div>
              <dt>counter</dt>
              <dd>{counter}</dd>
            </div>
            <div>
              <dt>lastVisited</dt>
              <dd>{lastVisited}</dd>
            </div>
            <div>
              <dt>实现文件</dt>
              <dd>src/store/use-app-store.ts</dd>
            </div>
          </dl>
          <pre className="code-sample">
            <code>{`const counter = useAppStore(
  (state) => state.counter,
)

const increment = useAppStore(
  (state) => state.increment,
)`}</code>
          </pre>
        </aside>
      </div>
    </div>
  );
}
