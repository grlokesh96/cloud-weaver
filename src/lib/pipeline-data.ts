import type { IconType } from "react-icons";
import {
  SiGithub, SiGitlab, SiBitbucket, SiGithubactions, SiJenkins, SiCircleci, SiCoderabbit,
  SiNodedotjs, SiNpm, SiYarn, SiPnpm, SiApachemaven, SiGradle, SiPython, SiGo,
  SiComposer, SiNuget, SiBazel, SiGnu, SiRust,
  SiEslint, SiPodman, SiSonarqubeserver, SiSonar, SiSnyk, SiOwasp, SiDependabot, SiRenovate, SiPrettier,
  SiApachejmeter, SiK6, SiLocust, SiGatling, SiBlazemeter, SiJest, SiPostman, SiDocker, SiTerraform, SiHelm, SiArgo, SiFlux,
  SiKubernetes, SiJfrog, SiCloudbees, SiTrivy, SiSpdx, SiHashicorp, SiAnsible, SiPulumi,
  SiPrometheus, SiGrafana, SiOpentelemetry, SiDatadog, SiDynatrace, SiFluentbit,
  SiDash0,
  SiPagerduty, SiJira, SiPortswigger, SiZap, SiFalco, SiAqua, SiVault,
} from "react-icons/si";
import { FaSlack, FaGitAlt } from "react-icons/fa6";
import { BsMicrosoftTeams } from "react-icons/bs";
import { SiPaloaltonetworks } from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { GoShieldLock, GoPeople, GoGitPullRequest, GoGitMerge } from "react-icons/go";
import { TbArrowsExchange } from "react-icons/tb";
import { GiBirdTwitter } from "react-icons/gi";
import {
  GitCommit, GitBranch, PlayCircle, Package, KeyRound, Sparkles, Network,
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
  velero: { name: "Velero", img: "/tech/velero.svg", color: "#239DE0" },
  awsBackup: { name: "AWS Backup", img: "/tech/aws-backup.svg", color: "#7AA116" },
  chaosMesh: { name: "Chaos Mesh", img: "/tech/chaos-mesh.svg", color: "#4CCAF8" },
  litmusChaos: { name: "LitmusChaos", img: "/tech/litmuschaos.svg", color: "#9C5ECA" },
  awsFis: { name: "AWS FIS", img: "/tech/aws-fis.svg", color: "#E7157B" },
  cilium: { name: "Cilium", img: "/tech/cilium.svg", color: "#F8C517" },
  istio: { name: "Istio", img: "/tech/istio.svg", color: "#466BB0" },
  linkerd: { name: "Linkerd", img: "/tech/linkerd.svg", color: "#2BEDA7" },
  hubble: { name: "Hubble", img: "/tech/hubble.svg", color: "#F8C517" },
  calico: { name: "Calico", img: "/tech/calico.svg", color: "#F58220" },
  vault: { name: "HashiCorp Vault", icon: SiVault, color: "#FFD814" },
  awsSecretsManager: { name: "AWS Secrets Manager", mono: "SM", img: "/tech/aws-secrets-manager.svg", color: "#DD344C" },
  azureKeyVault: { name: "Azure Key Vault", mono: "KV", img: "/tech/azure-key-vault.svg", color: "#0078D4" },
  externalSecrets: { name: "External Secrets Operator", mono: "ESO", img: "/tech/external-secrets-operator.svg", color: "#326CE5" },
  spiffeSpire: { name: "SPIFFE/SPIRE", mono: "SPI", img: "/tech/spiffe.svg", color: "#00AEEF" },

  preCommit: { name: "pre-commit", mono: "PC", img: "/tech/pre-commit.svg", color: "#FAB040" },
  husky: { name: "Husky", mono: "HU", img: "/tech/husky.svg", color: "#A78BFA" },
  commitlint: { name: "Commitlint", mono: "CL", img: "/tech/commitlint.svg", color: "#3B82F6" },
  lintStaged: { name: "lint-staged", mono: "LS", img: "/tech/lint-staged.svg", color: "#22C55E" },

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
  gitguardian: { name: "GitGuardian", mono: "GG", img: "/tech/gitguardian.svg", color: "#0047FF" },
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
  gcr:         { name: "Google Artifact Registry",     img: "/tech/google-artifact-registry.svg", color: "#4285F4" },
  sonar:       { name: "SonarQube",      icon: SiSonarqubeserver, color: "#4E9BCD" },
  semgrep:     { name: "Semgrep",        img: "/tech/semgrep.svg",   color: "#6366F1" },
  codeql:      { name: "CodeQL",         icon: SiGithub,         color: "#2088FF" },
  veracode:    { name: "Veracode", mono: "VC", img: "/tech/veracode.svg", color: "#00B9FF" },

  owaspDC:     { name: "OWASP DC",       icon: SiOwasp,          color: "#F26522" },
  snyk:        { name: "Snyk",           icon: SiSnyk,           color: "#8F8CE8" },
  dependabot:  { name: "Dependabot",     icon: SiDependabot,     color: "#42AEE8" },
  blackduck:   { name: "Black Duck", mono: "BD", img: "/tech/blackduck.svg", color: "#9A73B8" },
  renovate:    { name: "Renovate", icon: SiRenovate, color: "#1A1F6C" },

  k6: { name: "Grafana k6", icon: SiK6, color: "#7D64FF" },
  locust: { name: "Locust", icon: SiLocust, color: "#8CB843" },
  gatling: { name: "Gatling", icon: SiGatling, color: "#FF6B00" },
  artillery: { name: "Artillery", mono: "AR", img: "/tech/artillery.svg", color: "#A855F7" },
  blazemeter: { name: "BlazeMeter", icon: SiBlazemeter, color: "#CA1313" },
  jmeter:      { name: "JMeter",         icon: SiApachejmeter,   color: "#D22128" },
  jest:        { name: "Jest",           icon: SiJest,           color: "#C21325" },
  mocha:       { name: "Mocha",          mono: "MO", img: "/tech/mocha.svg",           color: "#C89B7B" },
  pytest:      { name: "PyTest",         mono: "PT", img: "/tech/pytest.svg", color: "#009FE3" },
  goTest:      { name: "Go Test",        icon: SiGo,             color: "#00ADD8" },
  postman:     { name: "Postman",        icon: SiPostman,        color: "#FF6C37" },
  playwright:  { name: "Playwright",     mono: "PW", img: "/tech/playwright.svg", color: "#2EAD33" },
  codecov:     { name: "Codecov",        mono: "CC", img: "/tech/codecov.svg", color: "#FF3D8F" },

  buildkit: { name: "BuildKit", mono: "BK", img: "/tech/buildkit.svg", color: "#2496ED" },
  buildah: { name: "Buildah", mono: "BH", img: "/tech/buildah.svg", color: "#892CA0" },
  buildpacks: { name: "Buildpacks", mono: "BP", img: "/tech/buildpacks.svg", color: "#007FFF" },
  jib:        { name: "Jib", mono: "JB", img: "/tech/jib.png", color: "#4285F4" },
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
  castai:      { name: "CAST AI", mono: "CA", img: "/tech/cast-ai.svg", color: "#6C5CE7" },

  trivy:       { name: "Trivy",          icon: SiTrivy,          color: "#5B8CFF" },
  grype:       { name: "Grype",          mono: "GR", img: "/tech/grype.png", color: "#FF6A00" },
  defectdojo:  { name: "DefectDojo",     mono: "DD", img: "/tech/defectdojo.svg", color: "#FF6B35" },
  dockerScout: { name: "Docker Scout",   mono: "DS", img: "/tech/docker-scout.png", color: "#7FE0C3" },
  snykCont:    { name: "Snyk Container", icon: SiSnyk,           color: "#8F8CE8" },

  syft:        { name: "Syft",           mono: "SY", img: "/tech/syft.svg",             color: "#7C3AED" },
  cyclonedx:   { name: "CycloneDX",      mono: "CDX", img: "/tech/cyclonedx.svg",            color: "#FF6C37" },
  spdx:        { name: "SPDX",           icon: SiSpdx,           color: "#4398CC" },
  cdxgen:      { name: "cdxgen", mono: "CDXG", img: "/tech/cdxgen.svg", color: "#FF6C37" },
  depTrack:    { name: "Dependency-Track", mono: "DT", img: "/tech/dependency-track.svg", color: "#0085CA" },
  amazonInspector: { name: "Amazon Inspector", mono: "AI", img: "/tech/amazon-inspector.svg", color: "#DD344C" },
  vexctl:      { name: "vexctl",           mono: "VX", img: "/tech/chainguard.svg", color: "#F8F6FE" },

  cosign:      { name: "Cosign",         mono: "CO", img: "/tech/cosign.svg", color: "#3B82F6" },
  sigstore:    { name: "Sigstore",       mono: "SS", img: "/tech/sigstore.svg", color: "#2E86AB" },
  notary:      { name: "Notary v2",      mono: "NT", img: "/tech/notary.svg", color: "#F59E0B" },
  cosignSigstore: { name: "Cosign (Sigstore)", mono: "CS", img: "/tech/cosign.svg", color: "#3B82F6" },
  notation:      { name: "Notation", mono: "NT", img: "/tech/notation.svg", color: "#F59E0B" },
  awsSigner:     { name: "AWS Signer", mono: "SGN", img: "/tech/aws-signer.svg", color: "#E7157B" },
  slsa:          { name: "SLSA", img: "/tech/slsa.svg", color: "#FF6740" },
  inToto:        { name: "in-toto", img: "/tech/in-toto.svg", color: "#0089DD" },
  ghAttestations: { name: "GitHub Artifact Attestations", icon: SiGithub, color: "#f0f6fc" },

  ecr:         { name: "Amazon ECR",     mono: "ECR", img: "/tech/aws-ecr.svg", color: "#FF9900" },
  dockerHub:   { name: "Docker Hub",     icon: SiDocker,         color: "#2496ED" },
  ghPackages:  { name: "GitHub Packages", mono: "GP", img: "/tech/github-packages.svg", color: "#f0f6fc" },
  jfrog:       { name: "JFrog",          icon: SiJfrog,          color: "#41BF47" },
  codeartifact: { name: "AWS CodeArtifact", mono: "CA", img: "/tech/aws-codeartifact.svg", color: "#C925D1" },
  harbor:      { name: "Harbor",         mono: "HB", img: "/tech/harbor.svg", color: "#60B932" },

  helm:        { name: "Helm",           icon: SiHelm,           color: "#5B8DEF" },
  flux: { name: "Flux CD", icon: SiFlux, color: "#5970EE" },
  flagger: { name: "Flagger", mono: "FL", img: "/tech/flagger.svg", color: "#3B82F6" },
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
  tetragon: { name: "Tetragon", mono: "TG", img: "/tech/tetragon.svg", color: "#6284C1" },
  sysdigSecure: { name: "Sysdig Secure", mono: "SS", img: "/tech/sysdig.svg", color: "#00AEEF" },
  guardduty: { name: "AWS GuardDuty", mono: "GD", img: "/tech/aws-guardduty.svg", color: "#E7157B" },

  prometheus:  { name: "Prometheus",     icon: SiPrometheus,     color: "#E6522C" },
  grafana:     { name: "Grafana",        icon: SiGrafana,        color: "#F46800" },
  loki:        { name: "Grafana Loki",   mono: "GL", img: "/tech/grafana-loki.svg",       color: "#F15B2B" },
  otel:        { name: "OpenTelemetry",  icon: SiOpentelemetry,  color: "#F5A800" },
  jaeger:      { name: "Jaeger",         mono: "JG", img: "/tech/jaeger.svg",             color: "#67CFE3" },
  dynatrace: { name: "Dynatrace", icon: SiDynatrace, color: "#1496FF" },
  holmesgpt: { name: "HolmesGPT", mono: "HG", img: "/tech/holmesgpt.svg", color: "#2BBFB2" },
  datadog:     { name: "Datadog",        icon: SiDatadog,        color: "#A57BE0" },
  dash0:       { name: "Dash0",          icon: SiDash0,          color: "#EA3D3B" },
  elk:         { name: "ELK Stack",      mono: "ELK", img: "/tech/elk-stack.svg",         color: "#00A9E5" },
  fluentbit:   { name: "Fluent Bit",     icon: SiFluentbit,      color: "#49BDA5" },

  slack:       { name: "Slack",          icon: FaSlack,          color: "#B45BB8" },
  teams:       { name: "MS Teams",       icon: BsMicrosoftTeams, color: "#A5A8F2" },
  pagerduty:   { name: "PagerDuty",      icon: SiPagerduty,      color: "#06AC38" },
  opsgenie: { name: "Opsgenie", mono: "OG", img: "/tech/opsgenie.svg", color: "#0052CC" },
  sns:         { name: "Amazon SNS",     mono: "SNS", img: "/tech/aws-sns.svg",        color: "#E7157B" },
  azMonitor:   { name: "Azure Monitor Alerts", mono: "AMA", img: "/tech/azure-monitor-alerts.svg", color: "#5EA0EF" },
  ghEnvironments: { name: "GitHub Environments", icon: SiGithubactions, color: "#2088FF" },
  kargo: { name: "Kargo", mono: "KG", img: "/tech/kargo.png", color: "#00C7B7" },
  jfrogArtifactory: { name: "JFrog Artifactory", icon: SiJfrog, color: "#41BF47" },
  cloudbees: { name: "CloudBees", icon: SiCloudbees, color: "#1976D2" },
  servicenow:  { name: "ServiceNow",     mono: "SN", img: "/tech/servicenow.svg",       color: "#A6D8C0" },
  jira:        { name: "Jira",           icon: SiJira,           color: "#5B94F0" },
  robusta:     { name: "Robusta", mono: "RB", img: "/tech/robusta.svg", color: "#2BBFB2" },
  ssmAutomation: { name: "AWS Systems Manager", img: "/tech/aws-systems-manager-automation.png", color: "#E7157B" },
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
    id: "scm", name: "Source Control", short: "Commit & push code",
    icon: GitCommit, tools: [T.github, T.gitlab, T.azRepos, T.bitbucket],
    categories: ["Source"],
    description: "Engineer authors code locally, signs commits, and pushes to a feature branch on the SCM.",
    input: "Local changes", output: "Signed commit on remote branch",
    bestPractices: ["Sign commits with GPG/SSH", "Small, focused PRs", "Conventional commit messages"],
    commands: ["git commit -S -m 'feat: ...'", "git push origin feature/x"],
  },
{
    id: "branch", name: "Pull Request & Branch Protection", short: "Reviews & merge gates",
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
    id: "secrets", name: "Secret Scanning", short: "Detect leaked credentials",
    icon: KeyRound, tools: [T.gitleaks, T.trufflehog, T.gitguardian, T.ghSecret, T.talisman, T.kingfisher],
    categories: ["Security"],
    description: "Scan diff and history for API keys, tokens, and private material before build.",
    input: "Source tree", output: "SARIF findings",
    bestPractices: ["Pre-commit hooks", "Rotate on detection", "Push protection enabled"],
    commands: ["gitleaks detect --redact"],
  },
{
    id: "deps", name: "Dependency Management", short: "Resolve & cache modules",
    icon: Package, tools: [T.npm, T.pip, T.cargo, T.bundler, T.maven, T.gradle, T.go, T.dependabot, T.renovate],
    categories: ["CI"],
    description: "Restore deterministic dependencies from lockfiles with layer caching and private registry proxy.",
    input: "Lockfile", output: "node_modules / .m2 / venv",
    bestPractices: ["Pin versions", "Verify checksums", "Private registry proxy"],
    commands: ["npm ci", "mvn -B dependency:go-offline"],
  },
{
    id: "lint", name: "Code Quality", short: "Lint & style checks",
    icon: Sparkles, tools: [T.eslint, T.sonar, T.ruff, T.prettier],
    categories: ["CI"],
    description: "Static style, complexity, and correctness checks with fail-fast gates.",
    input: "Source", output: "Lint report",
    bestPractices: ["Shared configs", "Autoformat in pre-commit", "Ratchet warnings to zero"],
    commands: ["eslint . --max-warnings=0"],
  },
{
    id: "sast", name: "SAST", short: "Static app security testing",
    icon: ShieldCheck, tools: [T.sonar, T.checkmarx, T.codeql, T.semgrep, T.veracode],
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
    id: "test", name: "Testing & Code Coverage", short: "Run tests & coverage",
    icon: FlaskConical, tools: [T.jmeter, T.jest, T.mocha, T.pytest, T.goTest, T.postman, T.playwright, T.codecov],
    categories: ["Testing"],
    description: "Fast unit + integration suites with coverage thresholds enforced in CI.",
    input: "Compiled code", output: "JUnit XML + coverage",
    bestPractices: ["≥80% branch coverage", "Parallel shards", "Mutation testing"],
    commands: ["jest --coverage --ci"],
  },
{
    id: "build", name: "Application Build", short: "Compile & package",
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
    id: "iac", name: "IaC Security & Compliance", short: "Terraform policy scan",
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
    id: "infra-approval", name: "Infrastructure Approval & Provisioning", short: "Approve controlled infrastructure changes",
    icon: ShieldCheck, tools: [T.terraform, T.terragrunt, T.spacelift, T.ghActions, T.harness],
    categories: ["Infrastructure", "Cloud", "Security"],
    description: "Run Terraform or OpenTofu plans through policy, IaC security, cost and human approval gates before provisioning. This independent workflow runs only for infrastructure changes.",
    input: "Reviewed IaC plan, security results, cost estimate and approval",
    output: "Approved infrastructure apply, verified resources and audit trail",
    bestPractices: ["Review immutable plan artifacts before applying", "Require approval for production changes", "Use short-lived OIDC credentials and least privilege", "Restrict apply to trusted protected environments", "Verify the actual deployed resources and record the plan", "Keep infrastructure changes independent of application releases"],
    commands: ["terraform plan -out=tfplan", "terraform show -json tfplan", "terraform apply tfplan"],
  },
  {
    id: "image-build", name: "Container Image Build", short: "Build reproducible OCI images",
    icon: Container, tools: [T.docker, T.buildkit, T.buildah, T.podman, T.buildpacks, T.jib],
    categories: ["Containers", "CI"],
    description: "Build an immutable OCI candidate image from the tested application using multi-stage Dockerfiles, minimal base images and reproducible build settings before scanning or registry promotion.",
    input: "Validated application artifact, Dockerfile and locked dependencies",
    output: "Locally built OCI candidate image and image digest",
    bestPractices: ["Use multi-stage builds and minimal trusted base images", "Pin base images by digest", "Use non-root users with minimal capabilities", "Use build caching without leaking secrets", "Support multi-platform builds only when required", "Scan the resulting image before promotion"],
    commands: ["docker buildx build --load -t app:commit-sha .", "docker image inspect app:commit-sha --format '{{.Id}}'", "podman build -t app:commit-sha ."],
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
    id: "sbom", name: "SBOM Generation", short: "Software bill of materials",
    icon: FileText, tools: [T.syft, T.cyclonedx, T.cdxgen, T.depTrack],
    categories: ["Security"],
    description: "Generate CycloneDX SBOMs for artifacts and source dependencies, then ingest them into Dependency-Track for ongoing vulnerability and policy analysis.",
    input: "Artifact", output: "SBOM & Vulnerability Audit (CycloneDX / Dependency-Track)",
    bestPractices: ["Attach to release", "Store in registry", "Diff between releases"],
    commands: ["syft app:sha -o cyclonedx-json > sbom.json"],
  },
  {
    id: "vex", name: "Vulnerability Management & VEX", short: "Prioritize actionable vulnerabilities",
    icon: Radar, tools: [T.defectdojo, T.depTrack, T.amazonInspector, T.vexctl],
    categories: ["Security", "Containers"],
    description: "Correlate image and dependency findings with SBOMs, exploitability, EPSS, exposure and business criticality. Record justified VEX statements to distinguish affected from not-affected components without hiding findings.",
    input: "SBOM, CVEs, scan findings and runtime exposure evidence",
    output: "Risk-ranked findings, remediation decisions and VEX records",
    bestPractices: ["Validate VEX assertions against documented evidence", "Prioritize exploitable and internet-exposed vulnerabilities", "Track exception expiry and accountable owners", "Reevaluate on new exploit intelligence", "Block releases on defined risk policy rather than CVSS alone"],
    commands: ["curl -X POST $DD_URL/api/v2/reimport-scan/ -H 'Authorization: Token $DD_TOKEN' -F 'file=@vulnerabilities.json' -F 'scan_type=Generic JSON Importer'", "vexctl create --product=\"app:1.0.0\" --vuln=\"CVE-2024-0001\" --status=\"not_affected\" --justification=\"code_not_reachable\"", "curl -X GET '$DD_URL/api/v2/findings/?severity=Critical&verified=true' -H 'Authorization: Token $DD_TOKEN'"],
  },
{
    id: "registry", name: "Artifact Registry", short: "Publish signed image",
    icon: Archive, tools: [T.ecr, T.acr, T.gcr, T.dockerHub, T.ghPackages, T.jfrog, T.codeartifact, T.harbor],
    categories: ["Cloud", "Containers"],
    description: "Publish the scanned candidate image with an immutable digest to a trusted registry; attach signatures and provenance after publication.",
    input: "Scanned candidate image", output: "Registry reference",
    bestPractices: ["Immutable tags", "Retention policy", "Cross-region replication"],
    commands: ["docker push ghcr.io/org/app@sha256:..."],
  },
  {
    id: "provenance", name: "Supply Chain Security & Provenance", short: "Attest trusted build origins",
    icon: ShieldCheck, tools: [T.slsa, T.inToto, T.ghAttestations],
    categories: ["Security", "Containers"],
    description: "Produce verifiable build provenance bound to the immutable registry image digest, recording the trusted source, builder and workflow identity before artifact promotion.",
    input: "Registry image digest, source revision and build metadata",
    output: "Signed provenance attestation bound to the image digest",
    bestPractices: ["Use trusted build workflows and least-privilege identities", "Bind provenance to image digests rather than mutable tags", "Use tamper-evident attestations and verify subjects", "Protect build secrets and signing credentials", "Validate provenance policies during admission"],
    commands: ["cosign attest --yes --predicate provenance.json --type slsaprovenance registry.example/app@sha256:IMAGE_DIGEST", "cosign verify-attestation --type slsaprovenance registry.example/app@sha256:IMAGE_DIGEST"],
  },
{
    id: "sign", name: "Image Signing", short: "Keyless sign & attest",
    icon: PenLine, tools: [T.cosignSigstore, T.notation, T.awsSigner],
    categories: ["Security", "Containers"],
    description: "Sign the immutable registry digest with Cosign, Notation or AWS Signer, and verify signatures and attached attestations before release promotion.",
    input: "Image + SBOM", output: "Signature + attestation",
    bestPractices: ["Keyless OIDC signing", "Verify at admission", "Rekor transparency log"],
    commands: ["cosign sign --yes registry.example/app@sha256:IMAGE_DIGEST", "cosign verify registry.example/app@sha256:IMAGE_DIGEST"],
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
    id: "deploy", name: "Kubernetes Deployment — Staging", short: "Progressive delivery",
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
    id: "performance", name: "Performance & Load Testing", short: "Validate latency, throughput and scale",
    icon: FlaskConical, tools: [T.k6, T.jmeter, T.locust, T.gatling, T.artillery, T.blazemeter],
    categories: ["Testing", "CD"],
    description: "Run realistic, safe load profiles against staging to validate throughput, latency, saturation and error-rate targets before production approval.",
    input: "Healthy staging URL, test scenarios and SLO thresholds",
    output: "Load-test report, performance regressions and release recommendation",
    bestPractices: ["Set explicit p95/p99 latency and error-rate thresholds", "Use representative data and bounded load in staging", "Measure saturation and autoscaling behavior", "Fail promotion when required SLOs are violated", "Never run uncontrolled destructive tests against production"],
    commands: ["k6 run --vus 100 --duration 5m load-test.js", "jmeter -n -t test.jmx -l results.jtl"],
  },
  {
    id: "release-approval", name: "Release Approval & Artifact Promotion", short: "Approve one verified image digest",
    icon: GitMerge, tools: [T.ghEnvironments, T.servicenow, T.kargo, T.jfrogArtifactory, T.cloudbees],
    categories: ["CD", "GitOps", "Security"],
    description: "Review staging, DAST and load-test evidence with security, compliance and human change-approval controls, then promote the same immutable image digest into the production release configuration.",
    input: "Verified staging release, testing results, signature and provenance",
    output: "Approved production release referencing the immutable image digest",
    bestPractices: ["Enforce protected production environment approvals", "Promote by digest without rebuilding the image", "Record approvals and change evidence", "Require green security and reliability gates", "Retain a documented rollback plan"],
    commands: ["gh api repos/OWNER/REPO/actions/runs --jq '.workflow_runs[0].status'", "argocd app diff app-prod"],
  },
  {
    id: "prod-deploy", name: "Production & Progressive Deployment", short: "Controlled rollout and rollback",
    icon: Rocket, tools: [T.argocd, T.argoRollouts, T.helm, T.flux, T.harness],
    categories: ["CD", "GitOps", "Cloud"],
    description: "Deploy the approved, policy-verified image digest through rolling, canary or blue-green strategies with health checks, SLO-based analysis, controlled traffic shifting and automated rollback.",
    input: "Approved production GitOps revision and verified image digest",
    output: "Verified production release or an audited rollback",
    bestPractices: ["Use canary or blue-green for risky changes", "Define SLO-based analysis and abort thresholds", "Verify readiness, availability and customer-facing SLIs", "Enforce image-signature policies at admission", "Roll back on unhealthy signals and record the decision"],
    commands: ["argocd app sync app-prod", "kubectl argo rollouts get rollout app-prod --watch", "kubectl argo rollouts abort app-prod"],
  },
{
    id: "network-security-mesh", name: "Network Security & Service Mesh", short: "Secure service-to-service communication",
    icon: Network, tools: [T.cilium, T.istio, T.linkerd, T.hubble, T.calico],
    categories: ["Security", "Infrastructure"],
    description: "Secure service-to-service communication, enforce network segmentation, implement zero-trust networking, enable mutual TLS, manage traffic policies and provide network-level observability across Kubernetes workloads. These are complementary capabilities or architectural alternatives, not required simultaneous installations.",
    input: "Kubernetes workloads, network policies, service identities and traffic rules",
    output: "Secure service communication, enforced network policies, encrypted traffic and network visibility",
    bestPractices: [
      "Implement zero-trust network architecture",
      "Enforce default-deny ingress and egress network policies",
      "Enable mutual TLS for service-to-service communication",
      "Implement namespace and workload-level network segmentation",
      "Enforce least-privilege network access",
      "Apply Layer 3, Layer 4 and supported Layer 7 traffic policies",
      "Monitor network flows and service dependencies",
      "Detect unauthorized east-west traffic",
      "Restrict external egress traffic",
      "Configure traffic timeouts, retries and circuit breaking where supported",
      "Validate network policies before production deployment",
      "Automate network policy enforcement through GitOps",
      "Monitor service mesh latency and resource overhead",
      "Rotate workload identity certificates automatically",
    ],
    commands: [
      "cilium status",
      "cilium connectivity test",
      "hubble observe --verdict DROPPED",
      "istioctl analyze",
      "istioctl proxy-status",
      "linkerd check",
      "linkerd viz stat deployments",
      "calicoctl get networkpolicy -A",
      "kubectl get networkpolicies -A",
      "kubectl get peerauthentication -A",
      "kubectl get authorizationpolicy -A",
    ],
  },
{
    id: "runtime", name: "Runtime Security", short: "eBPF & cloud runtime threat detection",
    icon: Radar, tools: [T.falco, T.tetragon, T.sysdigSecure, T.aqua, T.prismaCloud, T.guardduty],
    categories: ["Security", "Observability"],
    description: "Kernel-level eBPF detection of anomalous syscalls, process execution, and privilege escalation with Falco & Tetragon, paired with cloud workload runtime protection from Sysdig Secure, Aqua, Prisma Cloud, and AWS GuardDuty.",
    input: "Kernel events", output: "Alerts to SIEM",
    bestPractices: ["Custom Falco rules", "Auto-quarantine", "Stream to SIEM"],
    commands: ["falco -r /etc/falco/rules.d", "tetra getevents -o compact", "aws guardduty list-detectors"],
  },
{
    id: "monitor", name: "Observability & SLO Management", short: "Metrics, logs, traces",
    icon: Activity, tools: [T.prometheus, T.grafana, T.loki, T.otel, T.jaeger, T.datadog, T.dash0, T.elk, T.fluentbit],
    categories: ["Observability"],
    description: "Golden signals, SLOs, distributed traces, and correlated logs.",
    input: "OTel signals", output: "Dashboards + SLOs",
    bestPractices: ["RED + USE metrics", "Error budgets", "Trace-log correlation"],
    commands: ["kubectl port-forward svc/grafana 3000"],
  },
{
    id: "notify", name: "Notifications & Incident Management", short: "Alert the right team",
    icon: Bell, tools: [T.slack, T.teams, T.pagerduty, T.opsgenie, T.sns, T.azMonitor, T.servicenow, T.jira],
    categories: ["Observability"],
    description: "Route alerts, deploy events, and incidents to on-call and ChatOps.",
    input: "Alert / event", output: "Ticket / page",
    bestPractices: ["Symptom-based alerts", "Runbooks in alerts", "Post-incident review"],
    commands: ["curl -XPOST $SLACK_WEBHOOK ..."],
  },
{
    id: "disaster-recovery", name: "Disaster Recovery & Resilience", short: "Backup, recovery & resilience validation",
    icon: ShieldCheck, tools: [T.velero, T.awsBackup, T.chaosMesh, T.litmusChaos, T.awsFis],
    categories: ["Infrastructure", "Cloud", "Testing"],
    description: "Validate backup restoration, infrastructure failure recovery, application resilience, and Recovery Time Objective (RTO) and Recovery Point Objective (RPO) through automated recovery testing and controlled chaos engineering. Backup policies are established early; safe restoration tests and fault experiments run against appropriate deployed environments with production approval gates.",
    input: "Backup policies, recovery plans, infrastructure configurations and failure scenarios.",
    output: "Validated backups, recovery reports, resilience assessment and RTO/RPO validation results.",
    bestPractices: [
      "Define and validate RTO and RPO objectives",
      "Automate scheduled Kubernetes and cloud resource backups",
      "Regularly test backup restoration",
      "Implement cross-region and cross-account backup strategies where supported",
      "Enable immutable backups and protection against accidental deletion",
      "Encrypt backups at rest and in transit",
      "Conduct controlled chaos engineering experiments",
      "Validate pod, node and availability zone failure recovery",
      "Establish steady-state health metrics before fault injection",
      "Define experiment blast radius and automatic stop conditions",
      "Require approval for production chaos experiments",
      "Maintain disaster recovery runbooks and escalation procedures",
      "Monitor recovery time, data loss and application availability",
      "Conduct periodic disaster recovery drills",
      "Audit recovery results and continuously improve resilience",
    ],
    commands: [
      "velero backup get",
      "velero restore get",
      "velero backup describe app-backup --details",
      "aws backup list-backup-jobs",
      "aws backup list-restore-jobs",
      "kubectl get podchaos -A",
      "kubectl get chaosengines -A",
      "aws fis list-experiment-templates",
      "aws fis list-experiments",
    ],
  },
{
    id: "aiops", name: "AIOps & Self-Healing", short: "Automated alert triage, runbook execution & self-healing",
    icon: Bot, tools: [T.dynatrace, T.datadog, T.holmesgpt, T.robusta, T.castai, T.ssmAutomation],
    categories: ["Observability", "Cloud"],
    description: "Autonomous Kubernetes triage, alert correlation, and policy-governed remediation using Dynatrace Davis AI, Datadog Watchdog, HolmesGPT cluster investigations, Robusta automations, CAST AI optimization, and AWS Systems Manager runbooks.",
    input: "Alerts + diagnostic context + approved runbooks", output: "Audited remediation + verified recovery or escalation",
    bestPractices: ["Require approval for high-impact actions", "Use least-privilege execution roles", "Limit retries and blast radius; escalate failed recovery", "Audit actions and verify service health"],
    commands: ["holmes investigate alert", "robusta playbooks list", "aws ssm start-automation-execution --document-name AWS-RestartEC2Instance"],
  },
];


/** The six visual lifecycle groupings; infrastructure is independently triggered and operations run continuously. */
export interface PipelinePhase {
  id: string;
  name: string;
  note: string;
  stageIds: string[];
}
export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    "id": "developer",
    "name": "Developer & Source Control",
    "note": "Developer validation and controlled CI entry",
    "stageIds": [
      "pre-commit",
      "scm",
      "branch",
      "ci"
    ]
  },
  {
    "id": "integration",
    "name": "Continuous Integration & Security",
    "note": "Shift-left checks; independent jobs may run in parallel",
    "stageIds": [
      "secrets",
      "deps",
      "lint",
      "sast",
      "sca",
      "test",
      "build"
    ]
  },
  {
    "id": "infrastructure",
    "name": "Infrastructure & Cloud Governance",
    "note": "Independent infrastructure workflow; run on infrastructure changes",
    "stageIds": [
      "infrastructure",
      "iac",
      "finops",
      "secrets-identity",
      "infra-approval"
    ]
  },
  {
    "id": "supply-chain",
    "name": "Software Supply Chain Security",
    "note": "Build once, assess and sign by immutable digest",
    "stageIds": [
      "image-build",
      "container",
      "sbom",
      "vex",
      "registry",
      "provenance",
      "sign"
    ]
  },
  {
    "id": "delivery",
    "name": "Continuous Delivery & GitOps",
    "note": "Staging validation, approval and progressive production rollout",
    "stageIds": [
      "gitops",
      "policy",
      "deploy",
      "dast",
      "performance",
      "release-approval",
      "prod-deploy"
    ]
  },
  {
    "id": "operations",
    "name": "Continuous Operations & SRE",
    "note": "Always-on production safeguards, not sequential CI jobs",
    "stageIds": [
      "network-security-mesh",
      "runtime",
      "monitor",
      "notify",
      "disaster-recovery",
      "aiops"
    ]
  }
];

/** Presentational governance gates; simulator statuses are illustrative, not live enforcement. */
export interface PipelineGate {
  id: string;
  name: string;
  beforeStageId: string;
  description: string;
  checks: string[];
}
export const PIPELINE_GATES: PipelineGate[] = [
  { id: "quality-security", name: "Quality & Security Gate", beforeStageId: "infrastructure", description: "Validate application test, quality and security evidence before release packaging.", checks: ["Secret/SAST/SCA policies", "Code quality and coverage", "Passing tests and build"] },
  { id: "infrastructure-governance", name: "Infrastructure Governance Gate", beforeStageId: "infra-approval", description: "An independent approval checkpoint before any infrastructure apply.", checks: ["Reviewed IaC plan", "Policy and security scans", "Cost impact and authorized approval"] },
  { id: "artifact-trust", name: "Artifact Trust Gate", beforeStageId: "gitops", description: "Validate the immutable candidate artifact before deployment.", checks: ["Image digest and signature", "SBOM and vulnerability risk", "Provenance and policy validation"] },
  { id: "production-readiness", name: "Production Readiness Gate", beforeStageId: "prod-deploy", description: "Require release approval and successful staging validation.", checks: ["DAST and performance thresholds", "Approved change and rollback plan", "Same verified image digest"] },
];

export const PIPELINE_TOOL_COUNT = new Set(PIPELINE_STAGES.flatMap(stage => stage.tools.map(tool => tool.name))).size;

export const PIPELINE_FILTERS: (StageCategory | "All")[] = [
  "All", "Development", "Security", "Testing", "CI", "CD", "Containers",
  "Cloud", "Infrastructure", "GitOps", "Observability",
];

export type PipelineMetricCategory = "CI/CD" | "Security" | "Supply Chain Security" | "Governance" | "DORA" | "SRE";
export type PipelineMetricIcon = "CircleCheck" | "Timer" | "ShieldAlert" | "FileCheck" | "Fingerprint" | "ShieldCheck" | "Rocket" | "GitPullRequest" | "History" | "Activity" | "Gauge" | "GitCommitHorizontal";
export interface PipelineMetric {
  id: string;
  label: string;
  value: string;
  category: PipelineMetricCategory;
  icon: PipelineMetricIcon;
  description: string;
  futureSource: string;
  /** Consistent hypothetical calculation inputs and thresholds shown in the accessible tooltip. */
  context: string[];
  accent: string;
}

// Demonstration data only. Future telemetry adapters can supply values by metric ID.
export const PIPELINE_STATS: PipelineMetric[] = [
  {
    "id": "pipeline-success",
    "label": "Pipeline Success",
    "value": "96.8%",
    "category": "CI/CD",
    "icon": "CircleCheck",
    "description": "Percentage of completed pipeline runs that succeed.",
    "futureSource": "GitHub Actions",
    "accent": "#22d3ee",
    "context": [
      "1,210 successful runs out of 1,250 completed runs.",
      "Calculation: (1,210 / 1,250) × 100 = 96.8%."
    ]
  },
  {
    "id": "execution-time",
    "label": "Execution Time",
    "value": "18m 42s",
    "category": "CI/CD",
    "icon": "Timer",
    "description": "Average duration of completed pipeline runs.",
    "futureSource": "GitHub Actions",
    "accent": "#22d3ee",
    "context": [
      "Average duration across 1,250 completed pipeline runs.",
      "Average: 18 minutes 42 seconds per run."
    ]
  },
  {
    "id": "critical-cves",
    "label": "Critical CVEs",
    "value": "2",
    "category": "Security",
    "icon": "ShieldAlert",
    "description": "Number of unresolved critical vulnerabilities within the defined scanning scope.",
    "futureSource": "Trivy, Snyk",
    "accent": "#fb7185",
    "context": [
      "Two unresolved critical vulnerabilities in the defined hypothetical scanning scope.",
      "Warning threshold for this example: any unresolved critical CVEs (> 0)."
    ]
  },
  {
    "id": "sbom-coverage",
    "label": "SBOM Coverage",
    "value": "98.4%",
    "category": "Supply Chain Security",
    "icon": "FileCheck",
    "description": "Percentage of released artifacts with an associated SBOM.",
    "futureSource": "Syft, Dependency-Track",
    "accent": "#4ade80",
    "context": [
      "492 of 500 released artifacts have an associated SBOM.",
      "Calculation: (492 / 500) × 100 = 98.4%."
    ]
  },
  {
    "id": "signed-artifacts",
    "label": "Signed Artifacts",
    "value": "100%",
    "category": "Supply Chain Security",
    "icon": "Fingerprint",
    "description": "Percentage of released artifacts with verified signatures.",
    "futureSource": "Cosign",
    "accent": "#4ade80",
    "context": [
      "500 of 500 released artifacts have verified signatures.",
      "Calculation: (500 / 500) × 100 = 100%."
    ]
  },
  {
    "id": "policy-compliance",
    "label": "Policy Compliance",
    "value": "97.6%",
    "category": "Governance",
    "icon": "ShieldCheck",
    "description": "Percentage of evaluated resources or artifacts passing applicable policy checks.",
    "futureSource": "Kyverno, OPA Gatekeeper",
    "accent": "#4ade80",
    "context": [
      "976 of 1,000 evaluated policy checks passed.",
      "Calculation: (976 / 1,000) × 100 = 97.6%."
    ]
  },
  {
    "id": "deployment-frequency",
    "label": "Deployment Frequency",
    "value": "6.4/day",
    "category": "DORA",
    "icon": "Rocket",
    "description": "Average number of successful production deployments per day.",
    "futureSource": "Argo CD",
    "accent": "#c084fc",
    "context": [
      "192 successful production deployments over a 30-day reporting period.",
      "Calculation: 192 / 30 = 6.4 deployments per day."
    ]
  },
  {
    "id": "change-failure-rate",
    "label": "Change Failure Rate",
    "value": "4.7%",
    "category": "DORA",
    "icon": "GitPullRequest",
    "description": "Percentage of production deployments requiring remediation.",
    "futureSource": "Argo CD, incident records",
    "accent": "#c084fc",
    "context": [
      "9 of 192 successful production deployments subsequently required remediation.",
      "Calculation: (9 / 192) × 100 = 4.6875%, rounded to 4.7%."
    ]
  },
  {
    "id": "recovery-time",
    "label": "Failed Deployment Recovery Time",
    "value": "24 min",
    "category": "DORA",
    "icon": "History",
    "description": "Time required to recover from a failed deployment.",
    "futureSource": "Argo CD, incident records",
    "accent": "#c084fc",
    "context": [
      "Hypothetical average time from a failed deployment to service recovery.",
      "Example average: 24 minutes; incident timestamps would be required for a real measurement."
    ]
  },
  {
    "id": "availability-slo",
    "label": "Availability SLO",
    "value": "99.9%",
    "category": "SRE",
    "icon": "Activity",
    "description": "Target service availability within the defined measurement window.",
    "futureSource": "Prometheus, Grafana",
    "accent": "#22d3ee",
    "context": [
      "Configured availability target over a 30-day measurement window; this is not measured availability.",
      "A time-based 99.9% SLO allows 43.2 minutes of downtime in 30 days."
    ]
  },
  {
    "id": "error-budget",
    "label": "Error Budget Remaining",
    "value": "38%",
    "category": "SRE",
    "icon": "Gauge",
    "description": "Percentage of the allowed error budget remaining.",
    "futureSource": "Prometheus, Grafana",
    "accent": "#fbbf24",
    "context": [
      "99.9% time-based availability SLO over 30 days: 43.2 minutes total error budget.",
      "Approximately 26.8 minutes consumed and 16.4 minutes remaining (38%).",
      "Illustrative caution threshold: remaining error budget below 40%."
    ]
  },
  {
    "id": "lead-time",
    "label": "Change Lead Time",
    "value": "2h 35m",
    "category": "DORA",
    "icon": "GitCommitHorizontal",
    "description": "Time from code commit to successful production deployment.",
    "futureSource": "GitHub Actions, Argo CD",
    "accent": "#c084fc",
    "context": [
      "Hypothetical average time from code commit to successful production deployment.",
      "Example average: 2 hours 35 minutes across measured changes."
    ]
  }
];
