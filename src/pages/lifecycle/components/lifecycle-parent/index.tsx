import { Component, memo } from "react";
import { LifecycleChild } from "../lifecycle-child";
import type { LifecycleLogger } from "../../types";
import style from "./index.module.scss";
import { useLifecycleStore } from "../../store";

type LifecycleParentProps = {
  revision: number;
  onLog: LifecycleLogger;
};

type LifecycleParentState = {
  ready: boolean;
};

class LifecycleParentView extends Component<
  LifecycleParentProps,
  LifecycleParentState,
  number
> {
  state: LifecycleParentState = { ready: true };

  constructor(props: LifecycleParentProps) {
    super(props);
    props.onLog(
      "Parent",
      "constructor",
      props.revision === 0 ? "挂载" : "更新",
    );
  }

  static getDerivedStateFromProps(props: LifecycleParentProps) {
    props.onLog(
      "Parent",
      "getDerivedStateFromProps",
      props.revision === 0 ? "挂载" : "更新",
    );
    return null;
  }

  shouldComponentUpdate(nextProps: LifecycleParentProps) {
    this.props.onLog(
      "Parent",
      "shouldComponentUpdate",
      nextProps.revision === 0 ? "挂载" : "更新",
    );
    return true;
  }

  getSnapshotBeforeUpdate() {
    this.props.onLog("Parent", "getSnapshotBeforeUpdate", "更新");
    return this.props.revision;
  }

  componentDidMount() {
    this.props.onLog("Parent", "componentDidMount", "挂载");
  }

  componentDidUpdate() {
    this.props.onLog("Parent", "componentDidUpdate", "更新");
  }

  componentWillUnmount() {
    this.props.onLog("Parent", "componentWillUnmount", "卸载");
  }

  render() {
    const phase = this.props.revision === 0 ? "挂载" : "更新";

    this.props.onLog("Parent", "render", phase);

    return (
      <div className={style.lifecycleTree}>
        <div className={`${style.lifecycleNode} ${style.lifecycleNodeParent}`}>
          <span className={style.nodeDot} aria-hidden="true" />
          <div>
            <strong>Parent</strong>
            <small>parentRevision = {this.props.revision}</small>
          </div>
        </div>
        <div className={style.treeConnector} aria-hidden="true" />
        <LifecycleChild />
      </div>
    );
  }
}

export const LifecycleParent = memo(function LifecycleParent() {
  const parentRevision = useLifecycleStore((state) => state.parentRevision);
  const recordLifecycleEvent = useLifecycleStore(
    (state) => state.recordLifecycleEvent,
  );

  return (
    <LifecycleParentView
      onLog={recordLifecycleEvent}
      revision={parentRevision}
    />
  );
});
