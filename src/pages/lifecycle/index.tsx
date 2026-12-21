import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LifecycleParent } from "./components/lifecycle-parent";
import type {
  LifecycleEvent,
  LifecycleLogger,
  LifecyclePhase,
} from "../../types/lifecycle";
import "./index.sass";

const phaseClassNames: Record<LifecyclePhase, string> = {
  挂载: "phase-badge--mount",
  更新: "phase-badge--update",
  卸载: "phase-badge--unmount",
};

export function Lifecycle() {
  const [mounted, setMounted] = useState(true);
  const [revision, setRevision] = useState(0);
  const [logs, setLogs] = useState<LifecycleEvent[]>([]);
  const logsRef = useRef<LifecycleEvent[]>([]);
  const nextIdRef = useRef(0);
  const flushTimerRef = useRef<number | null>(null);

  const recordEvent = useCallback<LifecycleLogger>(
    (component, method, phase) => {
      nextIdRef.current += 1;
      logsRef.current = [
        ...logsRef.current,
        {
          id: nextIdRef.current,
          component,
          method,
          phase,
          at: performance.now(),
        },
      ];

      if (flushTimerRef.current === null) {
        flushTimerRef.current = window.setTimeout(() => {
          flushTimerRef.current = null;
          setLogs([...logsRef.current]);
        }, 0);
      }
    },
    [],
  );

  useEffect(() => {
    if (logsRef.current.length > 0 && flushTimerRef.current === null) {
      flushTimerRef.current = window.setTimeout(() => {
        flushTimerRef.current = null;
        setLogs([...logsRef.current]);
      }, 0);
    }

    return () => {
      if (flushTimerRef.current !== null) {
        window.clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
    };
  }, []);

  const clearLogs = () => {
    if (flushTimerRef.current !== null) {
      window.clearTimeout(flushTimerRef.current);
      flushTimerRef.current = null;
    }
    logsRef.current = [];
    nextIdRef.current = 0;
    setLogs([]);
  };

  const mountComponents = () => {
    setRevision(0);
    setMounted(true);
  };

  const unmountComponents = () => {
    setMounted(false);
    setRevision(0);
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Lifecycle Lab</span>
          <h1>React 生命周期顺序</h1>
          <p>
            使用父子类组件记录真实生命周期回调，通过操作按钮验证挂载、更新和卸载顺序。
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
            <span
              className={
                mounted ? "state-chip state-chip--online" : "state-chip"
              }
            >
              {mounted ? "已挂载" : "已卸载"}
            </span>
          </div>

          <div className="tree-viewport">
            {mounted ? (
              <LifecycleParent onLog={recordEvent} revision={revision} />
            ) : (
              <div className="empty-tree">
                <span aria-hidden="true">∅</span>
                <p>组件树当前未挂载</p>
              </div>
            )}
          </div>

          <div className="button-row">
            <button
              className="button button--primary"
              type="button"
              disabled={!mounted}
              onClick={() => setRevision((value) => value + 1)}
            >
              触发更新
            </button>
            <button
              className="button button--danger"
              type="button"
              disabled={!mounted}
              onClick={unmountComponents}
            >
              卸载组件
            </button>
            <button
              className="button button--secondary"
              type="button"
              disabled={mounted}
              onClick={mountComponents}
            >
              重新挂载
            </button>
          </div>
        </section>

        <section className="panel lifecycle-console">
          <div className="panel-header">
            <div>
              <span className="panel-label">Execution Log</span>
              <h2>实际执行顺序</h2>
            </div>
            <button className="text-button" type="button" onClick={clearLogs}>
              清空记录
            </button>
          </div>

          {import.meta.env.DEV && (
            <p className="dev-note">
              开发模式下 <code>StrictMode</code>{" "}
              会额外调用渲染阶段；清空记录后再更新，可以更清楚地观察一次更新链路。
            </p>
          )}

          <ol className="lifecycle-log" aria-live="polite">
            {logs.length === 0 ? (
              <li className="lifecycle-log__empty">
                暂无记录，请执行挂载、更新或卸载操作。
              </li>
            ) : (
              logs.map((event) => (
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
            <p>首次进入页面，观察父子组件完整的首次挂载记录。</p>
          </div>
          <div>
            <span>02</span>
            <p>清空记录并点击“触发更新”，对比 render 与 commit 阶段顺序。</p>
          </div>
          <div>
            <span>03</span>
            <p>卸载组件树，确认父子组件 componentWillUnmount 的调用顺序。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
