import { Link } from "react-router-dom";
import globalStyle from "../../index.module.scss";
import style from "./index.module.scss";
import { useZustandDemoStore } from "./store";

export function ZustandDemo() {
  const counter = useZustandDemoStore((state) => state.counter);
  const increment = useZustandDemoStore((state) => state.increment);
  const decrement = useZustandDemoStore((state) => state.decrement);
  const reset = useZustandDemoStore((state) => state.reset);
  const lastVisited = useZustandDemoStore((state) => state.lastVisited);

  return (
    <div className={globalStyle.page}>
      <div className={globalStyle.pageHeading}>
        <div>
          <span className={globalStyle.eyebrow}>Store Playground</span>
          <h1>Zustand 状态管理</h1>
          <p>当前值保存在该路由的 store 中，离开页面后再次返回仍会保留。</p>
        </div>
        <Link className={globalStyle.backLink} to="/">
          ← 返回菜单
        </Link>
      </div>

      <div className={style.zustandLayout}>
        <section
          className={`${globalStyle.panel} ${style.counterPanel}`}
          aria-label="计数器"
        >
          <span className={globalStyle.panelLabel}>Route Counter Store</span>
          <output className={style.counterValue} aria-live="polite">
            {counter}
          </output>
          <p className={style.counterCaption}>
            菜单页与布局读取同一个 store 实例
          </p>

          <div
            className={`${globalStyle.buttonRow} ${globalStyle.buttonRowCenter}`}
          >
            <button
              className={`${globalStyle.button} ${globalStyle.buttonSecondary}`}
              type="button"
              onClick={decrement}
            >
              − 减少
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonPrimary}`}
              type="button"
              onClick={increment}
            >
              + 增加
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonGhost}`}
              type="button"
              onClick={reset}
            >
              重置
            </button>
          </div>
        </section>

        <aside className={`${globalStyle.panel} ${style.storeInfo}`}>
          <div>
            <span className={globalStyle.panelLabel}>Store Snapshot</span>
            <h2>路由状态说明</h2>
          </div>
          <dl className={style.storeFacts}>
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
              <dd>src/pages/zustand-demo/store.ts</dd>
            </div>
          </dl>
          <pre className={style.codeSample}>
            <code>{`const counter = useZustandDemoStore(
  (state) => state.counter,
)

const increment = useZustandDemoStore(
  (state) => state.increment,
)`}</code>
          </pre>
        </aside>
      </div>
    </div>
  );
}
