import { Component } from "react";
import { useAppStore } from "../../../../store/use-app-store";
import type { LifecycleLogger } from "../../../../types/lifecycle";
import "./index.sass";

type LifecycleChildProps = {
  revision: number;
  onLog: LifecycleLogger;
};

type LifecycleChildState = {
  ready: boolean;
};

class LifecycleChildView extends Component<
  LifecycleChildProps,
  LifecycleChildState,
  number
> {
  state: LifecycleChildState = { ready: true };

  constructor(props: LifecycleChildProps) {
    super(props);
    props.onLog("Child", "constructor", props.revision === 0 ? "挂载" : "更新");
  }

  static getDerivedStateFromProps(props: LifecycleChildProps) {
    props.onLog(
      "Child",
      "getDerivedStateFromProps",
      props.revision === 0 ? "挂载" : "更新",
    );
    return null;
  }

  shouldComponentUpdate(nextProps: LifecycleChildProps) {
    this.props.onLog(
      "Child",
      "shouldComponentUpdate",
      nextProps.revision === 0 ? "挂载" : "更新",
    );
    return true;
  }

  getSnapshotBeforeUpdate() {
    this.props.onLog("Child", "getSnapshotBeforeUpdate", "更新");
    return this.props.revision;
  }

  componentDidMount() {
    this.props.onLog("Child", "componentDidMount", "挂载");
  }

  componentDidUpdate() {
    this.props.onLog("Child", "componentDidUpdate", "更新");
  }

  componentWillUnmount() {
    this.props.onLog("Child", "componentWillUnmount", "卸载");
  }

  render() {
    const phase = this.props.revision === 0 ? "挂载" : "更新";

    this.props.onLog("Child", "render", phase);

    return (
      <div className="lifecycle-node lifecycle-node--child">
        <span className="node-dot" aria-hidden="true" />
        <div>
          <strong>Child</strong>
          <small>childRevision = {this.props.revision}</small>
        </div>
      </div>
    );
  }
}

export const LifecycleChild = function LifecycleChild() {
  const childMounted = useAppStore((state) => state.childMounted);
  const childRevision = useAppStore((state) => state.childRevision);
  const recordLifecycleEvent = useAppStore(
    (state) => state.recordLifecycleEvent,
  );

  if (!childMounted) {
    return (
      <div className="lifecycle-node lifecycle-node--child lifecycle-node--empty">
        <span className="node-dot node-dot--empty" aria-hidden="true" />
        <div>
          <strong>Child</strong>
          <small>Zustand · 已卸载</small>
        </div>
      </div>
    );
  }

  return (
    <LifecycleChildView onLog={recordLifecycleEvent} revision={childRevision} />
  );
};
