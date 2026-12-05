import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { PIPELINE_STAGES } from "./pipeline-data";

function stageById(id: string) {
  const stage = PIPELINE_STAGES.find(item => item.id === id);
  assert.ok(stage, `Required pipeline stage is missing: ${id}`);
  return stage;
}

function stageIndex(id: string) {
  const index = PIPELINE_STAGES.findIndex(item => item.id === id);
  assert.ok(index >= 0, `Required pipeline stage is missing: ${id}`);
  return index;
}

describe("requested pipeline additions", () => {
  test("places GitGuardian immediately after TruffleHog in Secret Scanning with its static logo", () => {
    const stage = stageById("secrets");
    const names = stage.tools.map(tool => tool.name);
    assert.equal(stageIndex("secrets"), 4);
    assert.ok(names.includes("TruffleHog"));
    assert.equal(names.indexOf("GitGuardian"), names.indexOf("TruffleHog") + 1);
    assert.equal(names.filter(name => name === "GitGuardian").length, 1);
    assert.equal(stage.tools.find(tool => tool.name === "GitGuardian")?.img, "/tech/gitguardian.svg");
    const logo = readFileSync(new URL("../../public/tech/gitguardian.svg", import.meta.url), "utf8");
    assert.match(logo, /<svg\b/);
    assert.match(logo, /viewBox="-6 0 60 60"/);
    assert.match(logo, /fill="#F7FAFF"/);
  });

  test("shows six performance testing tools", () => {
    const stage = stageById("performance");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Grafana k6", "JMeter", "Locust", "Gatling", "Artillery", "BlazeMeter"]);
    assert.ok(!stage?.tools.some(tool => ["Playwright", "GitHub Actions", "Grafana"].includes(tool.name)));
    assert.equal(stage.tools.find(tool => tool.name === "Artillery")?.img, "/tech/artillery.svg");
    const artillery = readFileSync(new URL("../../public/tech/artillery.svg", import.meta.url), "utf8");
    assert.match(artillery, /<svg\b/);
    assert.match(artillery, /viewBox="[^"]+"/);
    assert.deepEqual(stage.categories, ["Testing", "CD"]);
    assert.equal(stageIndex("performance"), stageIndex("dast") + 1);
    assert.equal(stageIndex("release-approval"), stageIndex("performance") + 1);
    assert.ok(stage?.tools.every(tool => typeof tool.icon === "function" || Boolean(tool.img)));
    assert.deepEqual(stage?.commands, ["k6 run --vus 100 --duration 5m load-test.js", "jmeter -n -t test.jmx -l results.jtl"]);
  });

  test("shows the five requested release approval tools", () => {
    const stage = stageById("release-approval");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["GitHub Environments", "ServiceNow", "Kargo", "JFrog Artifactory", "CloudBees"]);
    assert.ok(!stage?.tools.some(tool => ["Argo CD", "Helm", "Harness"].includes(tool.name)));
    assert.equal(stage?.tools[2]?.img, "/tech/kargo.png");
    assert.ok(stage?.tools.every(tool => typeof tool.icon === "function" || Boolean(tool.img)));
  });

  test("removes Flagger from progressive deployment while preserving the other five tools", () => {
    const stage = stageById("prod-deploy");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Argo CD", "Argo Rollouts", "Helm", "Flux CD", "Harness"]);
    assert.ok(!stage?.tools.some(tool => tool.name === "Kubernetes"));
    assert.equal(typeof stage?.tools[3]?.icon, "function");
    assert.equal(stage?.tools[4]?.img, "/tech/harness.svg");
  });

  test("shows six Runtime Security tools", () => {
    const stage = stageById("runtime");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Falco", "Tetragon", "Sysdig Secure", "Aqua Security", "Prisma Cloud", "AWS GuardDuty"]);
    assert.ok(!stage?.tools.some(tool => tool.name === "Wiz"));
    for (const [name, path] of [["Tetragon", "/tech/tetragon.svg"], ["Sysdig Secure", "/tech/sysdig.svg"], ["Prisma Cloud", "/tech/prisma-cloud.svg"], ["AWS GuardDuty", "/tech/aws-guardduty.svg"]]) {
      assert.equal(stage?.tools.find(tool => tool.name === name)?.img, path);
    }
  });

  test("shows Opsgenie instead of AWS EventBridge", () => {
    const stage = stageById("notify");
    assert.equal(stage?.tools.length, 8);
    assert.equal(stage?.tools[3]?.name, "Opsgenie");
    assert.equal(stage?.tools[3]?.img, "/tech/opsgenie.svg");
    assert.ok(!stage?.tools.some(tool => tool.name === "AWS EventBridge"));
  });

  test("shows four local vector icons Pre-commit Validation", () => {
    const stage = stageById("pre-commit");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["pre-commit", "Husky", "Commitlint", "lint-staged"]);
    assert.deepEqual(stage?.tools.map(tool => tool.img), [
      "/tech/pre-commit.svg", "/tech/husky.svg", "/tech/commitlint.svg", "/tech/lint-staged.svg",
    ]);
  });

  test("shows all five Secrets & Identity Management logos", () => {
    const stage = stageById("secrets-identity");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "HashiCorp Vault", "AWS Secrets Manager", "Azure Key Vault", "External Secrets Operator", "SPIFFE/SPIRE",
    ]);
    assert.equal(typeof stage?.tools[0]?.icon, "function");
    assert.deepEqual(stage?.tools.slice(1).map(tool => tool.img), [
      "/tech/aws-secrets-manager.svg", "/tech/azure-key-vault.svg",
      "/tech/external-secrets-operator.svg", "/tech/spiffe.svg",
    ]);
    assert.ok(stage?.tools.every(tool => typeof tool.icon === "function" || /^\/tech\/[^/]+\.svg$/.test(tool.img ?? "")));
  });

  test("shows BuildKit and Buildah with local logos", () => {
    const stage = stageById("image-build");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Docker", "BuildKit", "Buildah", "Podman", "Buildpacks", "Jib"]);
    assert.equal(stage?.tools.find(tool => tool.name === "BuildKit")?.img, "/tech/buildkit.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Buildah")?.img, "/tech/buildah.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Buildpacks")?.img, "/tech/buildpacks.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Jib")?.img, "/tech/jib.png");
    assert.ok(!stage?.tools.some(tool => tool.name === "GitHub Actions"));
    assert.match(readFileSync(new URL("../../public/tech/buildpacks.svg", import.meta.url), "utf8"), /<svg\b/);
    assert.equal(readFileSync(new URL("../../public/tech/jib.png", import.meta.url)).subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.ok(!stage?.tools.some(tool => ["Docker Buildx", "Docker BuildKit"].includes(tool.name)));
  });

  test("shows the three requested image signing tools", () => {
    const stage = stageById("sign");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Cosign (Sigstore)", "Notation", "AWS Signer"]);
    assert.deepEqual(stage?.tools.map(tool => tool.img), ["/tech/cosign.svg", "/tech/notation.svg", "/tech/aws-signer.svg"]);
  });

  test("replaces supply-chain tools with SLSA, in-toto and GitHub Artifact Attestations", () => {
    const stage = stageById("provenance");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "SLSA", "in-toto", "GitHub Artifact Attestations",
    ]);
    assert.deepEqual(stage.tools.slice(0, 2).map(tool => tool.img), ["/tech/slsa.svg", "/tech/in-toto.svg"]);
    assert.equal(typeof stage.tools[2]?.icon, "function");
  });

  test("shows the requested SBOM tools", () => {
    const stage = stageById("sbom");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Syft", "CycloneDX", "cdxgen", "Dependency-Track"]);
    assert.equal(stage?.tools.find(tool => tool.name === "cdxgen")?.img, "/tech/cdxgen.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Dependency-Track")?.img, "/tech/dependency-track.svg");
    assert.ok(!stage?.tools.some(tool => tool.name === "SPDX"));
    assert.equal(stage?.output, "SBOM & Vulnerability Audit (CycloneDX / Dependency-Track)");
  });

  test("uses the static Black Duck SVG SCA", () => {
    const stage = stageById("sca");
    const tools = stage?.tools.filter(tool => tool.name === "Black Duck") ?? [];
    assert.equal(tools.length, 1);
    assert.equal(tools[0]?.img, "/tech/blackduck.svg");
    assert.equal(tools[0]?.color, "#9A73B8");
  });

  test("shows dependency managers and automated dependency updates", () => {
    const stage = stageById("deps");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["npm", "pip", "Cargo", "Bundler", "Maven", "Gradle", "Go", "Dependabot", "Renovate"]);
    assert.equal(stage?.tools.find(tool => tool.name === "pip")?.img, "/tech/pip.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Bundler")?.img, "/tech/bundler.svg");
  });

  test("includes Veracode alongside CodeQL SAST", () => {
    const stage = stageById("sast");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["SonarQube", "Checkmarx One", "CodeQL", "Semgrep", "Veracode"]);
    assert.equal(stage?.tools.find(tool => tool.name === "Veracode")?.img, "/tech/veracode.svg");
  });

  test("replaces GitHub and GitLab with CodeRabbit only in Branch Protection", () => {
    const stage = stageById("branch");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Branch Protection", "CODEOWNERS", "Pull Request", "Merge Request", "CodeRabbit",
    ]);
    const source = PIPELINE_STAGES.find(item => item.id === "scm");
    assert.deepEqual(source?.tools.slice(0, 2).map(tool => tool.name), ["GitHub", "GitLab"]);
  });

  test("places Azure Repos third and Bitbucket last in Source Control", () => {
    const stage = stageById("scm");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "GitHub", "GitLab", "Azure Repos", "Bitbucket",
    ]);
  });

  test("places Google Artifact Registry immediately after Azure ACR", () => {
    const stage = stageById("registry");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Amazon ECR", "Azure ACR", "Google Artifact Registry", "Docker Hub", "GitHub Packages", "JFrog", "AWS CodeArtifact", "Harbor",
    ]);
  });

  test("places AWS CodeArtifact immediately after JFrog with its static logo", () => {
    const tools = stageById("registry").tools;
    const index = tools.findIndex(t => t.name === "AWS CodeArtifact");
    assert.ok(index > 0, "AWS CodeArtifact tile is missing");
    assert.equal(tools[index - 1].name, "JFrog");
    assert.equal(tools[index].img, "/tech/aws-codeartifact.svg");
  });
  test("gives Google Artifact Registry its static logo", () => {
    const tool = stageById("registry").tools.find(t => t.name === "Google Artifact Registry");
    assert.ok(tool, "Google Artifact Registry tile is missing");
    const logo = tool.img;
    assert.ok(typeof logo === "string", `Google Artifact Registry should have a logo, got ${String(logo)}`);
    assert.equal(logo, "/tech/google-artifact-registry.svg");
  });

  test("shows DefectDojo, Dependency-Track, Amazon Inspector and vexctl in Vulnerability Management & VEX", () => {
    const stage = stageById("vex");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["DefectDojo", "Dependency-Track", "Amazon Inspector", "vexctl"]);
    assert.ok(!stage?.tools.some(tool => ["Trivy", "Grype", "Snyk", "OWASP DC"].includes(tool.name)));
    assert.equal(stage?.tools.find(tool => tool.name === "DefectDojo")?.img, "/tech/defectdojo.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Amazon Inspector")?.img, "/tech/amazon-inspector.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "vexctl")?.img, "/tech/chainguard.svg");
    const inspector = readFileSync(new URL("../../public/tech/amazon-inspector.svg", import.meta.url), "utf8");
    assert.match(inspector, /<svg\b/);
    assert.match(inspector, /Arch_Amazon-Inspector_48/);
    const chainguard = readFileSync(new URL("../../public/tech/chainguard.svg", import.meta.url), "utf8");
    assert.match(chainguard, /<svg\b/);
    assert.match(chainguard, /fill="#F8F6FE"/);
    const logo = readFileSync(new URL("../../public/tech/defectdojo.svg", import.meta.url), "utf8");
    assert.match(logo, /<svg\b/);
    assert.match(logo, /fill="#ff6b35"/);
  });

  test("has nonempty stages with unique identifiers", () => {
    assert.ok(PIPELINE_STAGES.length > 0);
    assert.equal(new Set(PIPELINE_STAGES.map(stage => stage.id)).size, PIPELINE_STAGES.length);
  });

  test("places Infrastructure as Code after Application Build and before IaC Security", () => {
    assert.equal(stageIndex("infrastructure"), stageIndex("build") + 1);
    assert.equal(stageIndex("iac"), stageIndex("infrastructure") + 1);
    assert.deepEqual(stageById("infrastructure").tools.map(tool => tool.name), [
      "Terraform", "Terragrunt", "Ansible", "Spacelift", "Pulumi",
    ]);
  });

  test("keeps infrastructure approval after security and cost gates and before image build", () => {
    const approval = stageById("infra-approval");
    assert.ok(stageIndex("infra-approval") > stageIndex("iac"));
    assert.ok(stageIndex("infra-approval") > stageIndex("finops"));
    assert.equal(stageIndex("image-build"), stageIndex("infra-approval") + 1);
    assert.ok(approval.categories.includes("Infrastructure"));
    assert.ok(approval.commands.includes("terraform apply tfplan"));
  });

  test("includes Spacelift after Ansible with its local logo", () => {
    const stage = stageById("infrastructure");
    const placements = stage?.tools.map(tool => tool.name) ?? [];
    assert.deepEqual(placements, ["Terraform", "Terragrunt", "Ansible", "Spacelift", "Pulumi"]);
    const logo = stage?.tools.find(tool => tool.name === "Spacelift")?.img;
    assert.equal(logo, "/tech/spacelift.svg");
  });

  test("includes Terragrunt immediately after Terraform with its local logo", () => {
    const stage = stageById("infrastructure");
    const names = stage?.tools.map(tool => tool.name) ?? [];
    assert.equal(names.indexOf("Terragrunt"), names.indexOf("Terraform") + 1);
    const logo = stage?.tools.find(tool => tool.name === "Terragrunt")?.img;
    assert.equal(logo, "/tech/terragrunt.svg");
  });

  test("includes Infrastructure as Code and FinOps in Infrastructure and Cloud filters", () => {
    for (const id of ["infrastructure", "finops"]) {
      const stage = stageById(id);
      for (const category of ["Infrastructure", "Cloud"] as const) {
        assert.ok(stage.categories.includes(category));
        assert.ok(PIPELINE_STAGES.filter(item => item.categories.includes(category)).some(item => item.id === id));
      }
    }
  });

  test("shows Ruff in Code Quality with its official logo", () => {
    const stage = stageById("lint");
    const names = stage?.tools.map(tool => tool.name) ?? [];
    assert.deepEqual(names, ["ESLint", "SonarQube", "Ruff", "Prettier"]);
    const tool = stage?.tools.find(item => item.name === "Ruff");
    assert.equal(tool?.img, "/tech/ruff.svg");
  });

  test("places FinOps immediately after IaC Security and before infrastructure approval", () => {
    assert.equal(stageIndex("finops"), stageIndex("iac") + 1);
    assert.ok(stageIndex("finops") < stageIndex("infra-approval"));
    const stage = stageById("finops");
    assert.deepEqual(stage?.categories, ["Infrastructure", "Cloud"]);
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Infracost", "Kubecost", "OpenCost", "CAST AI"]);
  });

  test("includes CAST AI in FinOps and AIOps with its local logo", () => {
    const placements = PIPELINE_STAGES.flatMap(stage =>
      stage.tools.filter(tool => tool.name === "CAST AI").map(tool => ({ stage: stage.id, logo: tool.img }))
    );
    assert.deepEqual(placements, [{ stage: "finops", logo: "/tech/cast-ai.svg" }, { stage: "aiops", logo: "/tech/cast-ai.svg" }]);
  });

  test("places AIOps after Notifications and Disaster Recovery with its requested tools", () => {
    assert.equal(stageIndex("disaster-recovery"), stageIndex("notify") + 1);
    assert.equal(stageIndex("aiops"), stageIndex("disaster-recovery") + 1);
    const stage = stageById("aiops");
    assert.deepEqual(stage?.categories, ["Observability", "Cloud"]);
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Dynatrace", "Datadog", "HolmesGPT", "Robusta", "CAST AI", "AWS Systems Manager",
    ]);
    assert.ok(!stage?.tools.some(tool => ["incident.io", "PagerDuty Runbook Automation"].includes(tool.name)));
    assert.equal(stage?.tools[2]?.img, "/tech/holmesgpt.svg");
  });
});