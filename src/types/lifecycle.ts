export type LifecycleComponent = "Parent" | "Child";

export type LifecyclePhase = "挂载" | "更新" | "卸载";

export type LifecycleMethod =
  | "constructor"
  | "getDerivedStateFromProps"
  | "render"
  | "componentDidMount"
  | "shouldComponentUpdate"
  | "getSnapshotBeforeUpdate"
  | "componentDidUpdate"
  | "componentWillUnmount";

export type LifecycleLogger = (
  component: LifecycleComponent,
  method: LifecycleMethod,
  phase: LifecyclePhase,
) => void;

export type LifecycleEvent = {
  id: number;
  component: LifecycleComponent;
  method: LifecycleMethod;
  phase: LifecyclePhase;
  at: number;
};
