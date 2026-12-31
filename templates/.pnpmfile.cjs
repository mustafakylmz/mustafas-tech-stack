// typescript-eslint does not support TypeScript 7 yet.
// Builds and type checks stay on tsc-rs; only the lint tools get TypeScript 6.
const LINT_TYPESCRIPT = "^6.0.0";

function readPackage(pkg) {
  const isLintTool =
    pkg.name === "typescript-eslint" ||
    pkg.name.startsWith("@typescript-eslint/") ||
    pkg.name === "ts-api-utils";
  if (!isLintTool || !pkg.peerDependencies?.typescript) return pkg;
  const { typescript: _peer, ...peerDependencies } = pkg.peerDependencies;
  return { ...pkg, peerDependencies, dependencies: { ...pkg.dependencies, typescript: LINT_TYPESCRIPT } };
}

module.exports = { hooks: { readPackage } };
