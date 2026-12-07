import { test } from "node:test";
import { strict as assert } from "node:assert";
import { PIPELINE_STAGES } from "./pipeline-data";
import { stageMatchesQuery, toolMatches } from "./pipeline-search";

test("search finds the stage that lists a tool, ignoring case and spaces", () => {
  const hits = PIPELINE_STAGES.filter(s => stageMatchesQuery(s, "defect dojo"));
  assert.ok(hits.some(s => s.tools.some(t => t.name === "DefectDojo")));
});

test("empty query matches every stage; nonsense matches none", () => {
  assert.equal(PIPELINE_STAGES.filter(s => stageMatchesQuery(s, "  ")).length, PIPELINE_STAGES.length);
  assert.equal(PIPELINE_STAGES.filter(s => stageMatchesQuery(s, "zzqxnotatool")).length, 0);
});

test("tool highlight only marks matching tools", () => {
  assert.equal(toolMatches({ name: "Argo CD", color: "#fff" }, "argocd"), true);
  assert.equal(toolMatches({ name: "Terraform", color: "#fff" }, "argo"), false);
});
