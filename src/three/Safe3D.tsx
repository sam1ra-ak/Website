import { Component, Suspense, type ReactNode } from "react";

/** True if this browser can create a WebGL context. */
function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
const WEBGL = typeof document !== "undefined" && hasWebGL();

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e: unknown) {
    console.warn("3D scene disabled:", e);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Renders 3D only when the browser supports it; if it fails, shows the fallback instead of blanking the page. */
export default function Safe3D({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  if (!WEBGL) return <>{fallback}</>;
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Boundary>
  );
}
