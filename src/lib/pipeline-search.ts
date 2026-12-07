import type { PipelineStage, Tool } from "./pipeline-data";

const norm = (v: string) => v.toLowerCase().replace(/[\s._-]+/g, "");

export function toolMatches(tool: Tool, query: string): boolean {
  const q = norm(query);
  return q.length > 0 && norm(tool.name).includes(q);
}

export function stageMatchesQuery(stage: PipelineStage, query: string): boolean {
  const q = norm(query);
  if (!q) return true;
  return (
    stage.tools.some(t => norm(t.name).includes(q)) ||
    norm(stage.name).includes(q) ||
    norm(stage.short).includes(q) ||
    norm(stage.description).includes(q)
  );
}
