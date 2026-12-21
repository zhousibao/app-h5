import { Link } from "react-router-dom";
import { useAppStore } from "../../store/use-app-store";
import type { LifecyclePhase } from "../../types/lifecycle";
import { LifecycleParent } from "./components/lifecycle-parent";
import "./index.sass";

const phaseClassNames: Record<LifecyclePhase, string> = {
  挂载: "phase-badge--mount",
  更新: "phase-badge--update",
  卸载: "phase-badge--unmount",
};

export function Lifecycle() {
  const parentMounted = useAppStore((state) => state.parentMounted);
  const childMounted = useAppStore((state) => state.childMounted);
  const events = useAppStore((state) => state.lifecycleEvents);
  const mountLifecycleComponents = useAppStore(
    (state) => state.mountLifecycleComponents,
  );
  const updateParent = useAppStore((state) => state.updateParent);
  const updateChild = useAppStore((state) => state.updateChild);
  const unmountParent = useAppStore((state) => state.unmountParent);
  const unmountChild = useAppStore((state) => state.unmountChild);
  const clearLifecycleEvents = useAppStore(
    (state) => state.clearLifecycleEvents,
  );
  const bothMounted = parentMounted && childMounted;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Lifecycle Lab</span>
          <h1>React 生命周期顺序</h1>
          <p>
            挂载状态、更新版本和日志统一由 Zustand
            驱动，通过父子类组件的真实回调验证每种操作的执行顺序。
          </p>
        </div>
        <Link className="back-link" to="/">
          ← 返回菜单
        </Link>
      </div>

      <div className="lifecycle-layout">
        <section className="panel lifecycle-stage">
          <div className="panel-header">
            <div>
              <span className="panel-label">Component Tree</span>
              <h2>组件树</h2>
            </div>
            <div className="state-chips">
              <span
                className={
                  parentMounted ? "state-chip state-chip--online" : "state-chip"
                }
              >
                Parent {parentMounted ? "已挂载" : "未挂载"}
              </span>
              <span
                className={
                  childMounted ? "state-chip state-chip--online" : "state-chip"
                }
              >
                Child {childMounted ? "已挂载" : "未挂载"}
              </span>
            </div>
          </div>

          <div className="tree-viewport">
            {parentMounted ? (
              <LifecycleParent />
            ) : (
              <div className="empty-tree">
                <span aria-hidden="true">∅</span>
                <p>组件树尚未挂载，点击“挂载”开始观察</p>
              </div>
            )}
          </div>

          <div className="lifecycle-actions">
            <button
              className="button button--primary"
              type="button"
              disabled={bothMounted}
              onClick={mountLifecycleComponents}
            >
              挂载
            </button>
            <button
              className="button button--secondary"
              type="button"
              disabled={!parentMounted}
              onClick={updateParent}
            >
              父组件更新
            </button>
            <button
              className="button button--secondary"
              type="button"
              disabled={!bothMounted}
              onClick={updateChild}
            >
              子组件更新
            </button>
            <button
              className="button button--danger"
              type="button"
              disabled={!parentMounted}
              onClick={unmountParent}
            >
              父组件卸载
            </button>
            <button
              className="button button--danger"
              type="button"
              disabled={!bothMounted}
              onClick={unmountChild}
            >
              子组件卸载
            </button>
          </div>
        </section>

        <section className="panel lifecycle-console">
          <div className="panel-header">
            <div>
              <span className="panel-label">Execution Log</span>
              <h2>实际执行顺序</h2>
            </div>
            <button
              className="text-button"
              type="button"
              onClick={clearLifecycleEvents}
            >
              清空记录
            </button>
          </div>

          <p className="dev-note">
            回调会先进入队列，再异步写入 Zustand
            日志，避免记录动作反向触发组件重渲染。
          </p>

          <ol className="lifecycle-log" aria-live="polite">
            {events.length === 0 ? (
              <li className="lifecycle-log__empty">
                暂无记录，请点击“挂载”或执行其他生命周期操作。
              </li>
            ) : (
              events.map((event) => (
                <li className="lifecycle-log__item" key={event.id}>
                  <span className="log-sequence">
                    {String(event.id).padStart(2, "0")}
                  </span>
                  <span
                    className={`component-badge component-badge--${event.component.toLowerCase()}`}
                  >
                    {event.component}
                  </span>
                  <code>{event.method}</code>
                  <span
                    className={`phase-badge ${phaseClassNames[event.phase]}`}
                  >
                    {event.phase}
                  </span>
                  <time>{event.at.toFixed(1)} ms</time>
                </li>
              ))
            )}
          </ol>
        </section>
      </div>

      <section className="observation-guide">
        <span className="eyebrow">Observe</span>
        <h2>推荐观察步骤</h2>
        <div className="guide-grid">
          <div>
            <span>01</span>
            <p>点击“挂载”，确认 Child 的 componentDidMount 先于 Parent。</p>
          </div>
          <div>
            <span>02</span>
            <p>清空后点击“父组件更新”，日志应只出现 Parent 的更新链路。</p>
          </div>
          <div>
            <span>03</span>
            <p>清空后点击“子组件更新”，日志应只出现 Child 的更新链路。</p>
          </div>
          <div>
            <span>04</span>
            <p>
              先恢复子组件再卸载父组件，Parent 先于 Child 执行
              componentWillUnmount。
            </p>
          </div>
          <div>
            <span>05</span>
            <p>重新挂载后单独卸载 Child，Parent 保留且不会产生更新日志。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
