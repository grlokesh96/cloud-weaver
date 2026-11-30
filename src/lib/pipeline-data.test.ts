import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { PIPELINE_STAGES } from "./pipeline-data";

describe("requested pipeline additions", () => {
  test("shows six performance testing tools in Stage 28", () => {
    const stage = PIPELINE_STAGES[27];
    assert.equal(stage?.id, "performance");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Grafana k6", "JMeter", "Locust", "Gatling", "Artillery", "BlazeMeter"]);
    assert.ok(!stage?.tools.some(tool => ["Playwright", "GitHub Actions", "Grafana"].includes(tool.name)));
    assert.equal(stage?.tools[4]?.img, "/tech/artillery.svg");
    assert.ok(stage?.tools.every(tool => typeof tool.icon === "function" || Boolean(tool.img)));
    assert.deepEqual(stage?.commands, ["k6 run --vus 100 --duration 5m load-test.js", "jmeter -n -t test.jmx -l results.jtl"]);
  });

  test("shows the five requested release approval tools in Stage 29", () => {
    const stage = PIPELINE_STAGES[28];
    assert.equal(stage?.id, "release-approval");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["GitHub Environments", "ServiceNow", "Kargo", "JFrog Artifactory", "CloudBees"]);
    assert.ok(!stage?.tools.some(tool => ["Argo CD", "Helm", "Harness"].includes(tool.name)));
    assert.equal(stage?.tools[2]?.img, "/tech/kargo.png");
    assert.ok(stage?.tools.every(tool => typeof tool.icon === "function" || Boolean(tool.img)));
  });

  test("shows six progressive deployment tools in Stage 30", () => {
    const stage = PIPELINE_STAGES[29];
    assert.equal(stage?.id, "prod-deploy");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Argo CD", "Argo Rollouts", "Helm", "Flux CD", "Flagger", "Harness"]);
    assert.ok(!stage?.tools.some(tool => tool.name === "Kubernetes"));
    assert.equal(typeof stage?.tools[3]?.icon, "function");
    assert.equal(stage?.tools[4]?.img, "/tech/flagger.svg");
  });

  test("shows six Runtime Security tools in Stage 32", () => {
    const stage = PIPELINE_STAGES[31];
    assert.equal(stage?.id, "runtime");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Falco", "Tetragon", "Sysdig Secure", "Aqua Security", "Prisma Cloud", "AWS GuardDuty"]);
    assert.ok(!stage?.tools.some(tool => tool.name === "Wiz"));
    for (const [name, path] of [["Tetragon", "/tech/tetragon.svg"], ["Sysdig Secure", "/tech/sysdig.svg"], ["Prisma Cloud", "/tech/prisma-cloud.svg"], ["AWS GuardDuty", "/tech/aws-guardduty.svg"]]) {
      assert.equal(stage?.tools.find(tool => tool.name === name)?.img, path);
    }
  });

  test("shows Opsgenie instead of AWS EventBridge in Stage 34", () => {
    const stage = PIPELINE_STAGES[33];
    assert.equal(stage?.id, "notify");
    assert.equal(stage?.tools.length, 8);
    assert.equal(stage?.tools[3]?.name, "Opsgenie");
    assert.equal(stage?.tools[3]?.img, "/tech/opsgenie.svg");
    assert.ok(!stage?.tools.some(tool => tool.name === "AWS EventBridge"));
  });

  test("shows four local vector icons in Stage 01 Pre-commit Validation", () => {
    const stage = PIPELINE_STAGES[0];
    assert.equal(stage?.id, "pre-commit");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["pre-commit", "Husky", "Commitlint", "lint-staged"]);
    assert.deepEqual(stage?.tools.map(tool => tool.img), [
      "/tech/pre-commit.svg", "/tech/husky.svg", "/tech/commitlint.svg", "/tech/lint-staged.svg",
    ]);
  });

  test("shows all five Secrets & Identity Management logos in Stage 15", () => {
    const stage = PIPELINE_STAGES[14];
    assert.equal(stage?.id, "secrets-identity");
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

  test("shows BuildKit and Buildah with local logos in Stage 17", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "image-build");
    assert.equal(PIPELINE_STAGES[16]?.id, "image-build");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Docker", "BuildKit", "Buildah", "Podman", "GitHub Actions"]);
    assert.equal(stage?.tools.find(tool => tool.name === "BuildKit")?.img, "/tech/buildkit.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Buildah")?.img, "/tech/buildah.svg");
    assert.ok(!stage?.tools.some(tool => ["Docker Buildx", "Docker BuildKit"].includes(tool.name)));
  });

  test("shows the three requested image signing tools in Stage 16", () => {
    const stage = PIPELINE_STAGES[15];
    assert.equal(stage?.id, "sign");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Cosign (Sigstore)", "Notation", "AWS Signer"]);
    assert.deepEqual(stage?.tools.map(tool => tool.img), ["/tech/cosign.svg", "/tech/notation.svg", "/tech/aws-signer.svg"]);
  });

  test("shows the requested SBOM tools in Stage 15", () => {
    const stage = PIPELINE_STAGES[14];
    assert.equal(stage?.id, "sbom");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["Syft", "CycloneDX", "cdxgen", "Dependency-Track"]);
    assert.equal(stage?.tools.find(tool => tool.name === "cdxgen")?.img, "/tech/cdxgen.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Dependency-Track")?.img, "/tech/dependency-track.svg");
    assert.ok(!stage?.tools.some(tool => tool.name === "SPDX"));
    assert.equal(stage?.output, "SBOM & Vulnerability Audit (CycloneDX / Dependency-Track)");
  });

  test("uses the static Black Duck SVG in Stage 08 SCA", () => {
    const stage = PIPELINE_STAGES[7];
    assert.equal(stage?.id, "sca");
    const tools = stage?.tools.filter(tool => tool.name === "Black Duck") ?? [];
    assert.equal(tools.length, 1);
    assert.equal(tools[0]?.img, "/tech/blackduck.svg");
  });

  test("shows the seven requested dependency managers in Stage 04", () => {
    const stage = PIPELINE_STAGES[3];
    assert.equal(stage?.id, "deps");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["npm", "pip", "Cargo", "Bundler", "Maven", "Gradle", "Go"]);
    assert.equal(stage?.tools.find(tool => tool.name === "pip")?.img, "/tech/pip.svg");
    assert.equal(stage?.tools.find(tool => tool.name === "Bundler")?.img, "/tech/bundler.svg");
  });

  test("replaces CodeQL with Veracode in Stage 07 SAST", () => {
    const stage = PIPELINE_STAGES[6];
    assert.equal(stage?.id, "sast");
    assert.deepEqual(stage?.tools.map(tool => tool.name), ["SonarQube", "Checkmarx One", "Semgrep", "Veracode", "Snyk Code"]);
    assert.equal(stage?.tools.find(tool => tool.name === "Veracode")?.img, "/tech/veracode.svg");
    assert.ok(!stage?.tools.some(tool => tool.name === "CodeQL"));
  });

  test("replaces GitHub and GitLab with CodeRabbit only in Branch Protection", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "branch");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Branch Protection", "CODEOWNERS", "Pull Request", "Merge Request", "CodeRabbit",
    ]);
    const source = PIPELINE_STAGES.find(item => item.id === "scm");
    assert.deepEqual(source?.tools.slice(0, 2).map(tool => tool.name), ["GitHub", "GitLab"]);
  });

  test("places Google GCR immediately after Azure ACR in Artifact Registry", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "registry");
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Amazon ECR", "Azure ACR", "Google GCR", "Docker Hub", "GitHub Packages", "JFrog", "Harbor",
    ]);
  });
  test("gives Google GCR the stored Artifact Registry logo", () => {
    const tool = PIPELINE_STAGES.find(stage => stage.id === "registry")?.tools.find(t => t.name === "Google GCR");
    assert.ok(tool, "Google GCR tile is missing from Artifact Registry");
    const logo = tool.img;
    assert.ok(typeof logo === "string", `Google GCR should have a logo, got ${String(logo)}`);
    assert.equal(logo, "/tech/google-artifact-registry.svg");
  });

  test("has 25 stages with unique identifiers", () => {
    assert.equal(PIPELINE_STAGES.length, 25);
    assert.equal(new Set(PIPELINE_STAGES.map(stage => stage.id)).size, 25);
  });

  test("places Infrastructure as Code at stage 11 after Build and before IaC Security", () => {
    assert.deepEqual(PIPELINE_STAGES.slice(9, 12).map(stage => stage.name), [
      "Build", "Infrastructure as Code", "IaC Security",
    ]);
    assert.deepEqual(PIPELINE_STAGES[10]?.tools.map(tool => tool.name), [
      "Terraform", "Terragrunt", "Ansible", "Spacelift", "Pulumi",
    ]);
  });

  test("includes Spacelift after Ansible with its local logo", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "infrastructure");
    const placements = stage?.tools.map(tool => tool.name) ?? [];
    assert.deepEqual(placements, ["Terraform", "Terragrunt", "Ansible", "Spacelift", "Pulumi"]);
    const logo = stage?.tools.find(tool => tool.name === "Spacelift")?.img;
    assert.equal(logo, "/tech/spacelift.svg");
  });

  test("includes Terragrunt immediately after Terraform with its local logo", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "infrastructure");
    const names = stage?.tools.map(tool => tool.name) ?? [];
    assert.equal(names.indexOf("Terragrunt"), names.indexOf("Terraform") + 1);
    const logo = stage?.tools.find(tool => tool.name === "Terragrunt")?.img;
    assert.equal(logo, "/tech/terragrunt.svg");
  });

  test("includes the new stage in Infrastructure and Cloud filters", () => {
    assert.deepEqual(PIPELINE_STAGES[10]?.categories, ["Infrastructure", "Cloud"]);
    assert.deepEqual(PIPELINE_STAGES.filter(stage => stage.categories.includes("Infrastructure")).map(stage => stage.name), [
      "Infrastructure as Code", "IaC Security", "FinOps & Cost Estimation",
    ]);
    assert.equal(PIPELINE_STAGES.filter(stage => stage.categories.includes("Cloud")).length, 5);
  });

  test("shows Ruff in Code Quality with its official logo", () => {
    const stage = PIPELINE_STAGES.find(item => item.id === "lint");
    const names = stage?.tools.map(tool => tool.name) ?? [];
    assert.deepEqual(names, ["ESLint", "SonarQube", "CodeQL", "Ruff", "Prettier"]);
    const tool = stage?.tools.find(item => item.name === "Ruff");
    assert.equal(tool?.img, "/tech/ruff.svg");
  });

  test("places FinOps immediately after IaC Security and before Container Security", () => {
    assert.deepEqual(PIPELINE_STAGES.slice(11, 14).map(stage => stage.name), [
      "IaC Security", "FinOps & Cost Estimation", "Container Security",
    ]);
    const stage = PIPELINE_STAGES.find(item => item.id === "finops");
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
    assert.deepEqual(PIPELINE_STAGES.slice(33, 36).map(stage => stage.id), ["notify", "disaster-recovery", "aiops"]);
    const stage = PIPELINE_STAGES.find(item => item.id === "aiops");
    assert.deepEqual(stage?.categories, ["Observability", "Cloud"]);
    assert.deepEqual(stage?.tools.map(tool => tool.name), [
      "Dynatrace", "Datadog", "HolmesGPT", "Robusta", "CAST AI", "AWS Systems Manager",
    ]);
    assert.ok(!stage?.tools.some(tool => ["incident.io", "PagerDuty Runbook Automation"].includes(tool.name)));
    assert.equal(stage?.tools[2]?.img, "/tech/holmesgpt.svg");
  });
});