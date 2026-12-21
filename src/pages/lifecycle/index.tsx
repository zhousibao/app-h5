import { Link } from "react-router-dom";
import type { LifecycleComponent, LifecyclePhase } from "./types";
import globalStyle from "../../index.module.scss";
import { LifecycleParent } from "./components/lifecycle-parent";
import style from "./index.module.scss";
import { useLifecycleStore } from "./store";

const phaseClassNames: Record<LifecyclePhase, string> = {
  挂载: style.phaseBadgeMount,
  更新: style.phaseBadgeUpdate,
  卸载: style.phaseBadgeUnmount,
};

const componentClassNames: Record<LifecycleComponent, string> = {
  Parent: style.componentBadgeParent,
  Child: style.componentBadgeChild,
};

export function Lifecycle() {
  const parentMounted = useLifecycleStore((state) => state.parentMounted);
  const childMounted = useLifecycleStore((state) => state.childMounted);
  const events = useLifecycleStore((state) => state.lifecycleEvents);
  const mountLifecycleComponents = useLifecycleStore(
    (state) => state.mountLifecycleComponents,
  );
  const updateParent = useLifecycleStore((state) => state.updateParent);
  const updateChild = useLifecycleStore((state) => state.updateChild);
  const unmountParent = useLifecycleStore((state) => state.unmountParent);
  const unmountChild = useLifecycleStore((state) => state.unmountChild);
  const clearLifecycleEvents = useLifecycleStore(
    (state) => state.clearLifecycleEvents,
  );
  const bothMounted = parentMounted && childMounted;

  return (
    <div className={globalStyle.page}>
      <div className={globalStyle.pageHeading}>
        <div>
          <span className={globalStyle.eyebrow}>Lifecycle Lab</span>
          <h1>React 生命周期顺序</h1>
          <p>
            挂载状态、更新版本和日志统一由 Zustand
            驱动，通过父子类组件的真实回调验证每种操作的执行顺序。
          </p>
        </div>
        <Link className={globalStyle.backLink} to="/">
          ← 返回菜单
        </Link>
      </div>

      <div className={style.lifecycleLayout}>
        <section className={`${globalStyle.panel} ${style.lifecycleStage}`}>
          <div className={style.panelHeader}>
            <div>
              <span className={globalStyle.panelLabel}>Component Tree</span>
              <h2>组件树</h2>
            </div>
            <div className={style.stateChips}>
              <span
                className={
                  parentMounted
                    ? `${style.stateChip} ${style.stateChipOnline}`
                    : style.stateChip
                }
              >
                Parent {parentMounted ? "已挂载" : "未挂载"}
              </span>
              <span
                className={
                  childMounted
                    ? `${style.stateChip} ${style.stateChipOnline}`
                    : style.stateChip
                }
              >
                Child {childMounted ? "已挂载" : "未挂载"}
              </span>
            </div>
          </div>

          <div className={style.treeViewport}>
            {parentMounted ? (
              <LifecycleParent />
            ) : (
              <div className={style.emptyTree}>
                <span aria-hidden="true">∅</span>
                <p>组件树尚未挂载，点击“挂载”开始观察</p>
              </div>
            )}
          </div>

          <div className={style.lifecycleActions}>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonPrimary} ${style.mountButton}`}
              type="button"
              disabled={bothMounted}
              onClick={mountLifecycleComponents}
            >
              挂载
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonSecondary}`}
              type="button"
              disabled={!parentMounted}
              onClick={updateParent}
            >
              父组件更新
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonSecondary}`}
              type="button"
              disabled={!bothMounted}
              onClick={updateChild}
            >
              子组件更新
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonDanger}`}
              type="button"
              disabled={!parentMounted}
              onClick={unmountParent}
            >
              父组件卸载
            </button>
            <button
              className={`${globalStyle.button} ${globalStyle.buttonDanger}`}
              type="button"
              disabled={!bothMounted}
              onClick={unmountChild}
            >
              子组件卸载
            </button>
          </div>
        </section>

        <section className={`${globalStyle.panel} ${style.lifecycleConsole}`}>
          <div className={style.panelHeader}>
            <div>
              <span className={globalStyle.panelLabel}>Execution Log</span>
              <h2>实际执行顺序</h2>
            </div>
            <button
              className={style.textButton}
              type="button"
              onClick={clearLifecycleEvents}
            >
              清空记录
            </button>
          </div>

          <p className={style.devNote}>
            回调会先进入队列，再异步写入 Zustand
            日志，避免记录动作反向触发组件重渲染。
          </p>

          <ol className={style.lifecycleLog} aria-live="polite">
            {events.length === 0 ? (
              <li className={style.lifecycleLogEmpty}>
                暂无记录，请点击“挂载”或执行其他生命周期操作。
              </li>
            ) : (
              events.map((event) => (
                <li className={style.lifecycleLogItem} key={event.id}>
                  <span className={style.logSequence}>
                    {String(event.id).padStart(2, "0")}
                  </span>
                  <span
                    className={`${style.componentBadge} ${componentClassNames[event.component]}`}
                  >
                    {event.component}
                  </span>
                  <code>{event.method}</code>
                  <span
                    className={`${style.phaseBadge} ${phaseClassNames[event.phase]}`}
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

      <section className={style.observationGuide}>
        <span className={globalStyle.eyebrow}>Observe</span>
        <h2>推荐观察步骤</h2>
        <div className={style.guideGrid}>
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
