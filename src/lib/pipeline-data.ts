import type { IconType } from "react-icons";
import {
  SiGithub, SiGitlab, SiBitbucket, SiGithubactions, SiJenkins, SiCircleci, SiCoderabbit,
  SiNodedotjs, SiNpm, SiYarn, SiPnpm, SiApachemaven, SiGradle, SiPython, SiGo,
  SiComposer, SiNuget, SiBazel, SiGnu, SiRust,
  SiEslint, SiPodman, SiSonarqubeserver, SiSonar, SiSnyk, SiOwasp, SiDependabot, SiRenovate, SiPrettier,
  SiApachejmeter, SiJest, SiPostman, SiDocker, SiTerraform, SiHelm, SiArgo,
  SiKubernetes, SiJfrog, SiTrivy, SiSpdx, SiHashicorp, SiAnsible, SiPulumi,
  SiPrometheus, SiGrafana, SiOpentelemetry, SiDatadog, SiFluentbit,
  SiDash0,
  SiPagerduty, SiJira, SiPortswigger, SiZap, SiFalco, SiAqua,
} from "react-icons/si";
import { FaSlack, FaGitAlt } from "react-icons/fa6";
import { BsMicrosoftTeams } from "react-icons/bs";
import { SiPaloaltonetworks } from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { GoShieldLock, GoPeople, GoGitPullRequest, GoGitMerge } from "react-icons/go";
import { TbArrowsExchange } from "react-icons/tb";
import { GiBirdTwitter } from "react-icons/gi";
import {
  GitCommit, GitBranch, PlayCircle, Package, KeyRound, Sparkles,
  ShieldCheck, Boxes, FlaskConical, Hammer, FileCode2, Container,
  FileText, PenLine, Archive, GitMerge, Scale, Rocket, Bug,
  Radar, Activity, Bell, CircleDollarSign, Bot, Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type StageCategory =
  | "Development" | "Source" | "CI" | "Security" | "Testing" | "Containers"
  | "Infrastructure" | "GitOps" | "CD" | "Observability" | "Cloud";

/** A tool inside a stage: either a real brand icon or a monogram fallback with brand color. */
export interface Tool {
  name: string;
  color: string;         // official brand color (or accent for monograms)
  icon?: IconType;       // react-icons brand SVG (Simple Icons / FA6)
  mono?: string;         // 1-3 letter monogram fallback when no official icon exists
  img?: string;          // official logo image path (public/) when no react-icon exists
}

export interface PipelineStage {
  id: string;
  name: string;
  short: string;
  icon: LucideIcon;         // stage-header icon (semantic)
  tools: Tool[];
  categories: StageCategory[];
  description: string;
  input: string;
  output: string;
  bestPractices: string[];
  commands: string[];
}

// ---------- Tool presets (reused across stages) ----------
const T = {
  vault: { name: "HashiCorp Vault", mono: "V", color: "#FFD814" },
  awsSecretsManager: { name: "AWS Secrets Manager", mono: "SM", img: "/tech/aws-secrets-manager.svg", color: "#DD344C" },
  azureKeyVault: { name: "Azure Key Vault", mono: "KV", color: "#0078D4" },
  externalSecrets: { name: "External Secrets Operator", mono: "ESO", color: "#326CE5" },
  spiffeSpire: { name: "SPIFFE/SPIRE", mono: "SPI", color: "#4A90D9" },

  preCommit: { name: "pre-commit", mono: "PC", color: "#FAB040" },
  husky: { name: "Husky", mono: "HU", color: "#A78BFA" },
  commitlint: { name: "Commitlint", mono: "CL", color: "#3B82F6" },
  lintStaged: { name: "lint-staged", mono: "LS", color: "#22C55E" },

  github:      { name: "GitHub",         icon: SiGithub,         color: "#f0f6fc" },
  gitlab:      { name: "GitLab",         icon: SiGitlab,         color: "#FC6D26" },
  bitbucket:   { name: "Bitbucket",      icon: SiBitbucket,      color: "#2684FF" },
  azRepos:     { name: "Azure Repos",    mono: "AR", img: "/tech/azure-repos.svg", color: "#E15815" },
  codeowners:  { name: "CODEOWNERS",     mono: "CO", icon: GoPeople, color: "#8B949E" },
  pr:          { name: "Pull Request",   mono: "PR", icon: GoGitPullRequest,             color: "#2088FF" },
  mr:          { name: "Merge Request",  mono: "MR", icon: GoGitMerge,    color: "#FC6D26" },
  branchProt:  { name: "Branch Protection", mono: "BP", icon: GoShieldLock,          color: "#3FB950" },
  coderabbit:  { name: "CodeRabbit", icon: SiCoderabbit, color: "#FF570A" },

  ghActions:   { name: "GitHub Actions", icon: SiGithubactions,  color: "#2088FF" },
  gitlabCI:    { name: "GitLab CI",      icon: SiGitlab,         color: "#FC6D26" },
  jenkins:     { name: "Jenkins",        icon: SiJenkins,        color: "#D24939" },
  azdo:        { name: "Azure DevOps",   icon: VscAzureDevops,   color: "#0078D4" },
  circleci:    { name: "CircleCI",       icon: SiCircleci,       color: "#00CCBD" },
  harness:     { name: "Harness",        mono: "HN", img: "/tech/harness.svg",             color: "#4FB3FF" },

  node:        { name: "Node.js",        icon: SiNodedotjs,      color: "#3C873A" },
  npm:         { name: "npm",            icon: SiNpm,            color: "#CB3837" },
  pip:         { name: "pip", mono: "PIP", img: "/tech/pip.svg", color: "#3775A9" },
  bundler:     { name: "Bundler", mono: "BD", img: "/tech/bundler.svg", color: "#CC342D" },
  yarn:        { name: "Yarn",           icon: SiYarn,           color: "#2C8EBB" },
  pnpm:        { name: "pnpm",           icon: SiPnpm,           color: "#F69220" },
  maven:       { name: "Maven",          icon: SiApachemaven,    color: "#C71A36" },
  gradle:      { name: "Gradle",         icon: SiGradle,         color: "#5FD3C9" },
  python:      { name: "Python",         icon: SiPython,         color: "#3776AB" },
  go:          { name: "Go",             icon: SiGo,             color: "#00ADD8" },
  composer:    { name: "Composer",       icon: SiComposer,       color: "#D9A679" },
  nuget:       { name: "NuGet",          icon: SiNuget,          color: "#5AA9E6" },

  gitleaks:    { name: "Gitleaks",       mono: "GL", img: "/tech/gitleaks.png",             color: "#EE1C25" },
  trufflehog:  { name: "TruffleHog",     mono: "TH", img: "/tech/trufflehog.png", color: "#7B4397" },
  ghSecret:    { name: "GH Secret Scan", icon: SiGithub,         color: "#3FB950" },
  talisman:    { name: "Talisman",       mono: "TA", img: "/tech/talisman.png",        color: "#F0B45A" },
  kingfisher:  { name: "Kingfisher",     mono: "KF", img: "/tech/kingfisher.png",      color: "#47A76A" },

  eslint:      { name: "ESLint",         icon: SiEslint,         color: "#8A72F0" },
  pylint:      { name: "Pylint",         mono: "PY", img: "/tech/pylint.svg",             color: "#FFD43B" },
  ruff:        { name: "Ruff",           mono: "RU", img: "/tech/ruff.svg",               color: "#D7FF64" },
  checkstyle:  { name: "Checkstyle",     mono: "CS", img: "/tech/checkstyle.png",             color: "#F5A623" },
  prettier:    { name: "Prettier",       icon: SiPrettier,       color: "#F7B93E" },
  pmd:         { name: "PMD",            mono: "PMD", img: "/tech/pmd.svg",            color: "#7B68EE" },
  spotbugs:    { name: "SpotBugs",       mono: "SB", img: "/tech/spotbugs.png",             color: "#E44D26" },

  checkmarx:   { name: "Checkmarx One",  mono: "CX", img: "/tech/checkmarx.png", color: "#00A1E0" },
  podman:      { name: "Podman",         icon: SiPodman,         color: "#C77DDB" },
  acr:         { name: "Azure ACR",      mono: "ACR", img: "/tech/azure-acr.svg", color: "#0078D4" },
  gcr:         { name: "Google GCR",     img: "/tech/google-artifact-registry.svg", color: "#4285F4" },
  sonar:       { name: "SonarQube",      icon: SiSonarqubeserver, color: "#4E9BCD" },
  semgrep:     { name: "Semgrep",        img: "/tech/semgrep.svg",   color: "#6366F1" },
  codeql:      { name: "CodeQL",         icon: SiGithub,         color: "#2088FF" },
  veracode:    { name: "Veracode", mono: "VC", img: "/tech/veracode.svg", color: "#00B9FF" },
  snykCode:    { name: "Snyk Code",      icon: SiSnyk,           color: "#8F8CE8" },

  owaspDC:     { name: "OWASP DC",       icon: SiOwasp,          color: "#F26522" },
  snyk:        { name: "Snyk",           icon: SiSnyk,           color: "#8F8CE8" },
  dependabot:  { name: "Dependabot",     icon: SiDependabot,     color: "#42AEE8" },
  blackduck:   { name: "Black Duck", mono: "BD", img: "/tech/blackduck.svg", color: "#FFC20E" },
  renovate:    { name: "Black Duck", mono: "BD", img: "/tech/blackduck.svg", color: "#FFC20E" }, // backward-compatibility alias

  jmeter:      { name: "JMeter",         icon: SiApachejmeter,   color: "#D22128" },
  jest:        { name: "Jest",           icon: SiJest,           color: "#C21325" },
  mocha:       { name: "Mocha",          mono: "MO", img: "/tech/mocha.svg",           color: "#C89B7B" },
  pytest:      { name: "PyTest",         mono: "PT", img: "/tech/pytest.svg", color: "#009FE3" },
  goTest:      { name: "Go Test",        icon: SiGo,             color: "#00ADD8" },
  postman:     { name: "Postman",        icon: SiPostman,        color: "#FF6C37" },
  playwright:  { name: "Playwright",     mono: "PW", img: "/tech/playwright.svg", color: "#2EAD33" },
  codecov:     { name: "Codecov",        mono: "CC", img: "/tech/codecov.svg", color: "#FF3D8F" },

  docker:      { name: "Docker",         icon: SiDocker,         color: "#2496ED" },
  make:        { name: "Make",           icon: SiGnu,            color: "#E05B57" },
  bazel:       { name: "Bazel",          icon: SiBazel,          color: "#43A047" },
  goBuild:     { name: "Go Build",       icon: SiGo,             color: "#00ADD8" },
  cargo:       { name: "Cargo",          icon: SiRust,           color: "#F74C00" },
  vite:        { name: "Vite",           mono: "VI", img: "/tech/vite.svg",           color: "#BD34FE" },

  terraform:   { name: "Terraform",      icon: SiTerraform,      color: "#7B42BC" },
  terragrunt:  { name: "Terragrunt",     mono: "TG", img: "/tech/terragrunt.svg",   color: "#B068E9" },
  ansible:     { name: "Ansible",        icon: SiAnsible,        color: "#EE0000" },
  spacelift:   { name: "Spacelift",      mono: "SP", img: "/tech/spacelift.svg",    color: "#7C47FC" },
  pulumi:      { name: "Pulumi",         icon: SiPulumi,         color: "#8A3391" },
  checkov:     { name: "Checkov",        mono: "CK", icon: SiPaloaltonetworks, color: "#FA582D" },
  tfsec:       { name: "tfsec",          mono: "TS", img: "/tech/tfsec.png", color: "#00A98F" },
  terrascan:   { name: "Terrascan",      mono: "TC", img: "/tech/terrascan.png", color: "#00B0FF" },
  kics:        { name: "KICS",           mono: "KI", img: "/tech/kics.png", color: "#EF4444" },
  cloudsploit: { name: "CloudSploit",    mono: "CS", img: "/tech/cloudsploit.png", color: "#08B1D5" },

  infracost:   { name: "Infracost", img: "/tech/infracost.svg", color: "#DB44B8" },
  kubecost:    { name: "Kubecost", img: "/tech/kubecost.svg", color: "#2CA66F" },
  opencost:    { name: "OpenCost", img: "/tech/opencost.svg", color: "#00AEEF" },
  castai:      { name: "CAST AI", img: "/tech/cast-ai.svg", color: "#FFFFFF" },

  trivy:       { name: "Trivy",          icon: SiTrivy,          color: "#5B8CFF" },
  grype:       { name: "Grype",          mono: "GR", img: "/tech/grype.png", color: "#FF6A00" },
  dockerScout: { name: "Docker Scout",   mono: "DS", img: "/tech/docker-scout.png", color: "#7FE0C3" },
  snykCont:    { name: "Snyk Container", icon: SiSnyk,           color: "#8F8CE8" },

  syft:        { name: "Syft",           mono: "SY", img: "/tech/syft.svg",             color: "#7C3AED" },
  cyclonedx:   { name: "CycloneDX",      mono: "CDX", img: "/tech/cyclonedx.svg",            color: "#FF6C37" },
  spdx:        { name: "SPDX",           icon: SiSpdx,           color: "#4398CC" },
  cdxgen:      { name: "cdxgen", mono: "CDXG", img: "/tech/cdxgen.svg", color: "#FF6C37" },
  depTrack:    { name: "Dependency-Track", mono: "DT", img: "/tech/dependency-track.svg", color: "#0085CA" },

  cosign:      { name: "Cosign",         mono: "CO", img: "/tech/cosign.svg", color: "#3B82F6" },
  sigstore:    { name: "Sigstore",       mono: "SS", img: "/tech/sigstore.svg", color: "#2E86AB" },
  notary:      { name: "Notary v2",      mono: "NT", img: "/tech/notary.svg", color: "#F59E0B" },
  cosignSigstore: { name: "Cosign (Sigstore)", mono: "CS", img: "/tech/cosign.svg", color: "#3B82F6" },
  notation:      { name: "Notation", mono: "NT", img: "/tech/notation.svg", color: "#F59E0B" },
  awsSigner:     { name: "AWS Signer", mono: "SGN", img: "/tech/aws-signer.svg", color: "#E7157B" },

  ecr:         { name: "Amazon ECR",     mono: "ECR", img: "/tech/aws-ecr.svg", color: "#FF9900" },
  dockerHub:   { name: "Docker Hub",     icon: SiDocker,         color: "#2496ED" },
  ghPackages:  { name: "GitHub Packages", mono: "GP", img: "/tech/github-packages.svg", color: "#f0f6fc" },
  jfrog:       { name: "JFrog",          icon: SiJfrog,          color: "#41BF47" },
  harbor:      { name: "Harbor",         mono: "HB", img: "/tech/harbor.svg", color: "#60B932" },

  helm:        { name: "Helm",           icon: SiHelm,           color: "#5B8DEF" },
  argocd:      { name: "Argo CD",        icon: SiArgo,           color: "#EF7B4D" },
  gitRepo:     { name: "Git Repo",       icon: FaGitAlt,         color: "#F05133" },

  kyverno:     { name: "Kyverno",        mono: "KY", img: "/tech/kyverno.svg",             color: "#00B39F" },
  opa:         { name: "OPA Gatekeeper", mono: "OPA", img: "/tech/opa.svg",            color: "#7D4CDB" },
  k8s:         { name: "Kubernetes",     icon: SiKubernetes,     color: "#326CE5" },
  sentinel:    { name: "Sentinel",       icon: SiHashicorp,      color: "#A98BF0" },
  conftest:    { name: "Conftest",       mono: "CF", img: "/tech/conftest.svg", color: "#2FA36B" },

  eks:         { name: "Amazon EKS",     mono: "EKS", img: "/tech/aws-eks.svg", color: "#FF9900" },
  aks:         { name: "Azure AKS",      mono: "AKS", img: "/tech/azure-aks.svg", color: "#0078D4" },
  blueGreen:   { name: "Blue/Green",     mono: "B/G", icon: TbArrowsExchange,            color: "#3B82F6" },
  canary:      { name: "Canary",         mono: "CN", icon: GiBirdTwitter,             color: "#F59E0B" },
  argoRollouts:{ name: "Argo Rollouts",  mono: "AR", img: "/tech/argo-rollouts.png", color: "#F97316" },

  zap:         { name: "OWASP ZAP",      icon: SiZap,            color: "#3FA6E8" },
  burp:        { name: "Burp Suite",     icon: SiPortswigger,    color: "#FF6633" },
  nikto:       { name: "Invicti",        mono: "IN", img: "/tech/invicti.png", color: "#1E90FF" },
  stackhawk:   { name: "StackHawk",      mono: "SH", img: "/tech/stackhawk.png", color: "#00CBC6" },

  falco:       { name: "Falco",          icon: SiFalco,          color: "#00AEC7" },
  prismaCloud: { name: "Prisma Cloud",   mono: "PC", img: "/tech/prisma-cloud.svg",             color: "#F04E23" },
  aqua:        { name: "Aqua Security",  icon: SiAqua,           color: "#5B8CFF" },
  sysdig:      { name: "Sysdig",         mono: "SD", img: "/tech/sysdig.png",             color: "#00AEEF" },
  wiz:         { name: "Wiz",            mono: "WZ", img: "/tech/wiz.svg",                color: "#4D6CFA" },

  prometheus:  { name: "Prometheus",     icon: SiPrometheus,     color: "#E6522C" },
  grafana:     { name: "Grafana",        icon: SiGrafana,        color: "#F46800" },
  loki:        { name: "Grafana Loki",   mono: "GL", img: "/tech/grafana-loki.svg",       color: "#F15B2B" },
  otel:        { name: "OpenTelemetry",  icon: SiOpentelemetry,  color: "#F5A800" },
  jaeger:      { name: "Jaeger",         mono: "JG", img: "/tech/jaeger.svg",             color: "#67CFE3" },
  datadog:     { name: "Datadog",        icon: SiDatadog,        color: "#A57BE0" },
  dash0:       { name: "Dash0",          icon: SiDash0,          color: "#EA3D3B" },
  elk:         { name: "ELK Stack",      mono: "ELK", img: "/tech/elk-stack.svg",         color: "#00A9E5" },
  fluentbit:   { name: "Fluent Bit",     icon: SiFluentbit,      color: "#49BDA5" },

  slack:       { name: "Slack",          icon: FaSlack,          color: "#B45BB8" },
  teams:       { name: "MS Teams",       icon: BsMicrosoftTeams, color: "#A5A8F2" },
  pagerduty:   { name: "PagerDuty",      icon: SiPagerduty,      color: "#06AC38" },
  eventbridge: { name: "AWS EventBridge", mono: "EB", img: "/tech/aws-eventbridge.svg", color: "#E7157B" },
  sns:         { name: "Amazon SNS",     mono: "SNS", img: "/tech/aws-sns.svg",        color: "#E7157B" },
  azMonitor:   { name: "Azure Monitor Alerts", mono: "AMA", img: "/tech/azure-monitor-alerts.svg", color: "#5EA0EF" },
  servicenow:  { name: "ServiceNow",     mono: "SN", img: "/tech/servicenow.svg",       color: "#A6D8C0" },
  jira:        { name: "Jira",           icon: SiJira,           color: "#5B94F0" },
  robusta:     { name: "Robusta", img: "/tech/robusta.svg", color: "#2BBFB2" },
  incidentio:  { name: "incident.io", img: "/tech/incident-io.svg", color: "#F25533" },
  pdRunbook:   { name: "PagerDuty Runbook Automation", icon: SiPagerduty, color: "#06AC38" },
  ssmAutomation: { name: "AWS Systems Manager Automation", img: "/tech/aws-systems-manager-automation.png", color: "#E7157B" },
} satisfies Record<string, Tool>;

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "pre-commit", name: "Pre-commit Validation", short: "Validate staged code & commits",
    icon: ShieldCheck, tools: [T.preCommit, T.husky, T.commitlint, T.lintStaged],
    categories: ["Development"],
    description: "Detect code quality, security, formatting and commit-standard issues before developers push their code.",
    input: "Local source code / staged files", output: "Validated commits",
    bestPractices: [
      "Shift-left security validation",
      "Automated linting and formatting",
      "Conventional commit enforcement",
      "Secret detection before commits",
      "YAML and JSON syntax validation",
      "Fast, staged-file validation",
      "Repeat mandatory checks in CI to prevent local hook bypass",
    ],
    commands: ["pre-commit install", "pre-commit run --all-files", "npx lint-staged", "npx commitlint --from HEAD~1 --to HEAD"],
  },
  {
    id: "secrets-identity", name: "Secrets & Identity Management", short: "Secure identities & secrets",
    icon: KeyRound, tools: [T.vault, T.awsSecretsManager, T.azureKeyVault, T.externalSecrets, T.spiffeSpire],
    categories: ["Security", "Cloud"],
    description: "Secure workload identities, short-lived credentials and application secrets through centralized secrets management, automated rotation and identity-based authentication.",
    input: "Workload identities, application secrets and authentication policies",
    output: "Short-lived credentials, authenticated workloads and securely injected secrets",
    bestPractices: [
      "Centralized secrets management",
      "OIDC-based authentication for CI/CD",
      "Short-lived and dynamically generated credentials",
      "Automated secret rotation and expiration",
      "Least-privilege IAM and RBAC policies",
      "Kubernetes secrets synchronization using External Secrets Operator",
      "Workload identity and mutual TLS using SPIFFE/SPIRE",
      "Encryption at rest and in transit",
      "Never hardcode credentials in source code, Docker images or pipeline files",
      "Enable secret access auditing and monitoring",
      "Prefer workload identity over static access keys",
      "Never expose sensitive values in CI/CD logs",
    ],
    commands: [
      "vault auth list",
      "vault secrets list",
      "aws secretsmanager list-secrets",
      "az keyvault secret list --vault-name my-vault",
      "kubectl get externalsecrets -A",
      "kubectl get clustersecretstores",
      "spire-server entry show",
    ],
  },
  {
    id: "scm", name: "Source Control", short: "Commit & push code",
    icon: GitCommit, tools: [T.github, T.gitlab, T.bitbucket, T.azRepos],
    categories: ["Source"],
    description: "Engineer authors code locally, signs commits, and pushes to a feature branch on the SCM.",
    input: "Local changes", output: "Signed commit on remote branch",
    bestPractices: ["Sign commits with GPG/SSH", "Small, focused PRs", "Conventional commit messages"],
    commands: ["git commit -S -m 'feat: ...'", "git push origin feature/x"],
  },
  {
    id: "branch", name: "Branch Protection", short: "Reviews & merge gates",
    icon: GitBranch, tools: [T.branchProt, T.codeowners, T.pr, T.mr, T.coderabbit],
    categories: ["Source"],
    description: "Enforce required reviews, status checks, signed commits, and CODEOWNERS on protected branches.",
    input: "Pull / merge request", output: "Approved, merge-ready change",
    bestPractices: ["Require 2 reviewers", "Dismiss stale reviews", "Enforce linear history"],
    commands: ["gh pr create", "gh pr review --approve"],
  },
  {
    id: "ci", name: "CI Platform", short: "Trigger build workflow",
    icon: PlayCircle, tools: [T.ghActions, T.gitlabCI, T.jenkins, T.azdo, T.harness],
    categories: ["CI"],
    description: "CI runner picks up the event and starts a hermetic build matrix with OIDC to cloud.",
    input: "Merge / PR event", output: "Workflow run",
    bestPractices: ["Ephemeral runners", "OIDC to cloud (no long-lived keys)", "Cache with lockfile hashes"],
    commands: ["gh workflow run ci.yml"],
  },
  {
    id: "deps", name: "Dependency Management", short: "Resolve & cache modules",
    icon: Package, tools: [T.npm, T.pip, T.cargo, T.bundler, T.maven, T.gradle, T.go],
    categories: ["CI"],
    description: "Restore deterministic dependencies from lockfiles with layer caching and private registry proxy.",
    input: "Lockfile", output: "node_modules / .m2 / venv",
    bestPractices: ["Pin versions", "Verify checksums", "Private registry proxy"],
    commands: ["npm ci", "mvn -B dependency:go-offline"],
  },
  {
    id: "secrets", name: "Secret Scanning", short: "Detect leaked credentials",
    icon: KeyRound, tools: [T.gitleaks, T.trufflehog, T.ghSecret, T.talisman, T.kingfisher],
    categories: ["Security"],
    description: "Scan diff and history for API keys, tokens, and private material before build.",
    input: "Source tree", output: "SARIF findings",
    bestPractices: ["Pre-commit hooks", "Rotate on detection", "Push protection enabled"],
    commands: ["gitleaks detect --redact"],
  },
  {
    id: "lint", name: "Code Quality", short: "Lint & style checks",
    icon: Sparkles, tools: [T.eslint, T.sonar, T.codeql, T.ruff, T.prettier],
    categories: ["CI"],
    description: "Static style, complexity, and correctness checks with fail-fast gates.",
    input: "Source", output: "Lint report",
    bestPractices: ["Shared configs", "Autoformat in pre-commit", "Ratchet warnings to zero"],
    commands: ["eslint . --max-warnings=0"],
  },
  {
    id: "sast", name: "SAST", short: "Static app security testing",
    icon: ShieldCheck, tools: [T.sonar, T.checkmarx, T.semgrep, T.veracode, T.snykCode],
    categories: ["Security"],
    description: "Deep static analysis for injection, auth, crypto, and CWE-tagged weaknesses.",
    input: "Source", output: "SARIF + PR annotations",
    bestPractices: ["Baseline on main", "Fail on new criticals", "Custom rulesets"],
    commands: ["semgrep --config=auto --error"],
  },
  {
    id: "sca", name: "Software Composition Analysis", short: "Dependency vuln scan",
    icon: Boxes, tools: [T.owaspDC, T.snyk, T.dependabot, T.blackduck],
    categories: ["Security"],
    description: "Detect vulnerable transitive dependencies and license risk; auto-PR patches.",
    input: "Lockfile / SBOM", output: "Vulnerability report",
    bestPractices: ["Auto-PR upgrades", "License allow-list", "Reachability analysis"],
    commands: ["snyk test --severity-threshold=high"],
  },
  {
    id: "test", name: "Testing", short: "Run tests & coverage",
    icon: FlaskConical, tools: [T.jmeter, T.jest, T.mocha, T.pytest, T.goTest, T.postman, T.playwright, T.codecov],
    categories: ["Testing"],
    description: "Fast unit + integration suites with coverage thresholds enforced in CI.",
    input: "Compiled code", output: "JUnit XML + coverage",
    bestPractices: ["≥80% branch coverage", "Parallel shards", "Mutation testing"],
    commands: ["jest --coverage --ci"],
  },
  {
    id: "build", name: "Build", short: "Compile & package",
    icon: Hammer, tools: [T.docker, T.podman, T.maven, T.gradle, T.make, T.bazel, T.goBuild, T.cargo, T.vite],
    categories: ["CI"],
    description: "Produce immutable, reproducible build artifacts with SLSA provenance.",
    input: "Source + deps", output: "JAR / bundle / OCI image",
    bestPractices: ["Reproducible builds", "Multi-stage Dockerfiles", "SLSA provenance"],
    commands: ["docker buildx build --sbom=true --provenance=true ."],
  },
  {
    id: "infrastructure", name: "Infrastructure as Code", short: "Cloud resources & provisioning",
    icon: Layers, tools: [T.terraform, T.terragrunt, T.ansible, T.spacelift, T.pulumi],
    categories: ["Infrastructure", "Cloud"],
    description: "Author declarative cloud infrastructure, network topologies, and configuration management as versioned code.",
    input: "Terraform / OpenTofu modules, Ansible playbooks, VPC & cluster definitions",
    output: "Versioned IaC plans, cloud resource states, provisioned network & compute topologies",
    bestPractices: [
      "Modular, reusable IaC blueprints across environments",
      "Remote state locking via S3 and DynamoDB backend",
      "Zero manual cloud console configuration (GitOps-driven IaC)",
      "Automated drift detection on scheduled runs",
    ],
    commands: ["terraform init && terraform plan", "tofu plan -out=tfplan", "ansible-playbook -i inventory site.yml --check"],
  },
  {
    id: "iac", name: "IaC Security", short: "Terraform policy scan",
    icon: FileCode2, tools: [T.checkov, T.tfsec, T.terrascan, T.kics, T.cloudsploit],
    categories: ["Security", "Infrastructure"],
    description: "Scan Terraform / Kubernetes manifests for misconfig, CIS, and compliance drift.",
    input: "*.tf / manifests", output: "Policy report",
    bestPractices: ["OPA policies as code", "Plan on PR", "Drift detection"],
    commands: ["checkov -d . --framework terraform"],
  },
  {
    id: "finops", name: "FinOps & Cost Estimation", short: "Shift-left cloud cost guardrails & PR cost impact",
    icon: CircleDollarSign, tools: [T.infracost, T.kubecost, T.opencost, T.castai],
    categories: ["Infrastructure", "Cloud"],
    description: "Estimate cloud cost changes in infrastructure PRs with Infracost, then use Kubecost and OpenCost workload allocation to inform right-sizing and cost guardrails. Estimates depend on usage assumptions and are not billing guarantees.",
    input: "Infrastructure plan + usage assumptions + workload cost data", output: "PR cost estimate + cost allocation insights",
    bestPractices: ["Review cost deltas before merge", "Keep usage assumptions current", "Allocate Kubernetes costs by team and namespace"],
    commands: ["infracost breakdown --path . --format json --out-file infracost.json", "infracost diff --path . --compare-to infracost.json"],
  },
  {
    id: "container", name: "Container Security", short: "Scan images for CVEs",
    icon: Container, tools: [T.trivy, T.grype, T.dockerScout, T.snykCont],
    categories: ["Security", "Containers"],
    description: "Scan OS packages and app layers of container images for known CVEs.",
    input: "OCI image", output: "CVE report",
    bestPractices: ["Distroless base", "Non-root user", "Fail on HIGH+"],
    commands: ["trivy image --severity HIGH,CRITICAL app:sha"],
  },
  {
    id: "sbom", name: "SBOM", short: "Software bill of materials",
    icon: FileText, tools: [T.syft, T.cyclonedx, T.cdxgen, T.depTrack],
    categories: ["Security"],
    description: "Generate CycloneDX SBOMs for artifacts and source dependencies, then ingest them into Dependency-Track for ongoing vulnerability and policy analysis.",
    input: "Artifact", output: "SBOM & Vulnerability Audit (CycloneDX / Dependency-Track)",
    bestPractices: ["Attach to release", "Store in registry", "Diff between releases"],
    commands: ["syft app:sha -o cyclonedx-json > sbom.json"],
  },
  {
    id: "sign", name: "Image Signing", short: "Keyless sign & attest",
    icon: PenLine, tools: [T.cosignSigstore, T.notation, T.awsSigner],
    categories: ["Security", "Containers"],
    description: "Keyless sign images and attach SBOM + provenance attestations to a transparency log.",
    input: "Image + SBOM", output: "Signature + attestation",
    bestPractices: ["Keyless OIDC signing", "Verify at admission", "Rekor transparency log"],
    commands: ["cosign sign --yes app:sha"],
  },
  {
    id: "registry", name: "Artifact Registry", short: "Publish signed image",
    icon: Archive, tools: [T.ecr, T.acr, T.gcr, T.dockerHub, T.ghPackages, T.jfrog, T.harbor],
    categories: ["Cloud", "Containers"],
    description: "Push signed, scanned image with immutable tags to a trusted registry.",
    input: "Signed image", output: "Registry reference",
    bestPractices: ["Immutable tags", "Retention policy", "Cross-region replication"],
    commands: ["docker push ghcr.io/org/app@sha256:..."],
  },
  {
    id: "gitops", name: "GitOps", short: "Declarative manifests",
    icon: GitMerge, tools: [T.github, T.helm, T.argocd, T.gitRepo],
    categories: ["GitOps", "CD"],
    description: "Bump image digest in the env repo; Argo CD detects drift and syncs.",
    input: "Image digest", output: "PR to env repo",
    bestPractices: ["Separate app & config repos", "App-of-apps", "Automated sync waves"],
    commands: ["argocd app sync app-prod"],
  },
  {
    id: "policy", name: "Policy Validation", short: "Admission validation",
    icon: Scale, tools: [T.kyverno, T.opa, T.sentinel, T.conftest],
    categories: ["Security", "GitOps"],
    description: "Cluster admission webhooks block non-compliant workloads (root, hostPath, unsigned).",
    input: "Manifest", output: "Admit / deny",
    bestPractices: ["Verify cosign signature", "Enforce PSS restricted", "Audit mode first"],
    commands: ["kubectl apply --dry-run=server"],
  },
  {
    id: "deploy", name: "Kubernetes Deployment", short: "Progressive delivery",
    icon: Rocket, tools: [T.eks, T.aks, T.k8s, T.helm, T.argocd, T.blueGreen, T.canary, T.argoRollouts],
    categories: ["CD", "GitOps", "Cloud"],
    description: "Progressive rollout with health checks, analysis, and automated rollback.",
    input: "Approved manifest", output: "Running Pods",
    bestPractices: ["Canary + metric analysis", "PDBs & HPAs", "Auto-rollback on SLO breach"],
    commands: ["helm upgrade --install app ./chart"],
  },
  {
    id: "dast", name: "DAST", short: "Dynamic security testing",
    icon: Bug, tools: [T.zap, T.burp, T.nikto, T.stackhawk],
    categories: ["Security", "Testing"],
    description: "Post-deploy black-box scan against staging / preview environment.",
    input: "Live URL", output: "DAST report",
    bestPractices: ["Auth'd scans", "Baseline diff", "Fire only in non-prod"],
    commands: ["zap-baseline.py -t https://staging"],
  },
  {
    id: "runtime", name: "Runtime Security", short: "eBPF threat detection",
    icon: Radar, tools: [T.falco, T.prismaCloud, T.aqua, T.sysdig, T.wiz],
    categories: ["Security", "Observability"],
    description: "Kernel-level detection of anomalous syscalls, exec spawn, and privilege escalation.",
    input: "Kernel events", output: "Alerts to SIEM",
    bestPractices: ["Custom Falco rules", "Auto-quarantine", "Stream to SIEM"],
    commands: ["falco -r /etc/falco/rules.d"],
  },
  {
    id: "monitor", name: "Observability", short: "Metrics, logs, traces",
    icon: Activity, tools: [T.prometheus, T.grafana, T.loki, T.otel, T.jaeger, T.datadog, T.dash0, T.elk, T.fluentbit],
    categories: ["Observability"],
    description: "Golden signals, SLOs, distributed traces, and correlated logs.",
    input: "OTel signals", output: "Dashboards + SLOs",
    bestPractices: ["RED + USE metrics", "Error budgets", "Trace-log correlation"],
    commands: ["kubectl port-forward svc/grafana 3000"],
  },
  {
    id: "notify", name: "Notifications", short: "Alert the right team",
    icon: Bell, tools: [T.slack, T.teams, T.pagerduty, T.eventbridge, T.sns, T.azMonitor, T.servicenow, T.jira],
    categories: ["Observability"],
    description: "Route alerts, deploy events, and incidents to on-call and ChatOps.",
    input: "Alert / event", output: "Ticket / page",
    bestPractices: ["Symptom-based alerts", "Runbooks in alerts", "Post-incident review"],
    commands: ["curl -XPOST $SLACK_WEBHOOK ..."],
  },
  {
    id: "aiops", name: "AIOps & Self-Healing", short: "Automated alert triage, runbook execution & self-healing",
    icon: Bot, tools: [T.robusta, T.incidentio, T.pdRunbook, T.ssmAutomation],
    categories: ["Observability", "Cloud"],
    description: "Correlate alerts and diagnostic evidence with Robusta, execute approved remediation through PagerDuty Runbook Automation and AWS Systems Manager Automation, and verify recovery against service health signals. AI-assisted triage is optional; remediation remains policy-controlled.",
    input: "Alerts + diagnostic context + approved runbooks", output: "Audited remediation + verified recovery or escalation",
    bestPractices: ["Require approval for high-impact actions", "Use least-privilege execution roles", "Limit retries and blast radius; escalate failed recovery", "Audit actions and verify service health"],
    commands: ["aws ssm describe-automation-documents", "aws ssm describe-automation-executions"],
  },
];

export const PIPELINE_FILTERS: (StageCategory | "All")[] = [
  "All", "Development", "Security", "Testing", "CI", "CD", "Containers",
  "Cloud", "Infrastructure", "GitOps", "Observability",
];

export const PIPELINE_STATS = [
  { label: "Pipeline Success", value: "98.7%", accent: "var(--color-aurora-3)" },
  { label: "Avg Execution", value: "20m 42s", accent: "var(--color-aurora-1)" },
  { label: "Critical Vulns", value: "0", accent: "var(--color-aurora-3)" },
  { label: "High / Med / Low", value: "0 · 2 · 14", accent: "var(--color-aurora-2)" },
  { label: "Code Coverage", value: "86%", accent: "var(--color-aurora-1)" },
  { label: "Artifacts Signed", value: "127", accent: "var(--color-aurora-2)" },
  { label: "Deployments", value: "2.5k+", accent: "var(--color-aurora-3)" },
  { label: "Pods Running", value: "184", accent: "var(--color-aurora-1)" },
];
