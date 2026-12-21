import { Component } from "react";
import { LifecycleChild } from "../lifecycle-child";
import type { LifecycleLogger } from "../../../../types/lifecycle";
import "./index.sass";

type LifecycleParentProps = {
  revision: number;
  onLog: LifecycleLogger;
};

type LifecycleParentState = {
  ready: boolean;
};

export class LifecycleParent extends Component<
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
      <div className="lifecycle-tree">
        <div className="lifecycle-node lifecycle-node--parent">
          <span className="node-dot" aria-hidden="true" />
          <div>
            <strong>Parent</strong>
            <small>props.revision = {this.props.revision}</small>
          </div>
        </div>
        <div className="tree-connector" aria-hidden="true" />
        <LifecycleChild
          onLog={this.props.onLog}
          revision={this.props.revision}
        />
      </div>
    );
  }
}
