import path from "node:path";

export function qorexPathOverride() {
  return (
    process.env.QOREX_EXECUTABLE ??
    path.join(process.cwd(), "..", "..", "qorex-rs", "target", "debug", "qorex")
  );
}
