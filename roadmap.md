# Pipeline additions

## Supply-chain tool replacement

- [x] Replace the selected stage tools with SLSA, in-toto, and GitHub Artifact Attestations using official logos.
- [x] Run pipeline tests and verify the stage and drawer on desktop and mobile.

- [x] Add official local logos for the requested tools; reuse the official PagerDuty brand icon.
- [x] Insert FinOps after IaC Security and AIOps after Notifications; derive stage counts dynamically.
- [x] Test stage ordering and categories; verify logos, filters, drawers, and simulator on desktop and mobile.

## CAST AI

- [x] Add CAST AI to FinOps with a centered official logo.
- [x] Update and run the pipeline test.
- [x] Verify the tile and detail drawer on desktop and mobile, then save.

## Google GCR logo

- [x] Replace the Stage 16 image with an official Artifact Registry logo stored with site assets.
- [x] Verify the logo in the stage card and detail drawer on desktop and mobile.

## Google GCR static delivery

- [x] Serve the official logo at the requested static path and update its regression test.
- [x] Verify HTTP delivery and desktop/mobile rendering; preserve the old CDN asset for previous deployments.

## Infrastructure as Code

- [x] Add the requested stage after Build with five recognizable tool logos.
- [x] Update ordering and category tests for 25 stages.
- [x] Verify filters, logos, detail drawer, density, and simulation on desktop and mobile.
## Spacelift in Infrastructure as Code

- [x] Add Spacelift after Ansible with its official mascot mark stored at public/tech/spacelift.svg.
- [x] Remove the OpenTofu and CloudFormation tiles and their unused presets.
- [x] Update and run the pipeline test; verify tiles, drawer, and layout on desktop and mobile.

## Stage 20 vulnerability management swap

- [x] Replace the two selected tiles with Amazon Inspector and vexctl; give vexctl Chainguard's brand mark.
- [x] Update and run the pipeline test; verify tiles, drawer, and layout on desktop and mobile.

## Stage 28 CI and deployment alignment

- [x] Replace stale stage offsets and totals with stable ID lookups, preserving current tool data.
- [x] Run both test entry points with zero failures.
- [x] Verify tracked Artillery asset and the six-tool stage on desktop and mobile.
- [x] Confirm preview build health; save verified fixes on the current main branch.
- [ ] User action required: Publish → Publish changes to update the live site; Git sync status must be checked in Project Settings → Git.
