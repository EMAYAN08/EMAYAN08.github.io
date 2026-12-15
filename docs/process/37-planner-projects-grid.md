# 37 — Planner: projects grid + project pages

**Goal:** show every project in one consistent card style, laid out as a paginated grid. Each card opens a project page built around its architecture diagram.

**Included (11):** TechVisor, TrackHit, ClusterScan, Product Availability Tracker, Azure 3-Tier, Trivia Titans, PizzaMan, BStore, Static Website on Azure, FinTrack and MyCampus.

**Left out:**
- forks
- the portfolio and profile repos
- private repos
- drive-test, go-sample-REST-API and Terraform-remote-backend: trivial or too small
- AndroidStudioAssignmentsDalhousie and KubernetesAssignmentDalhousie: collections of course assignments
- HighAvailability_AWS_Terraform_Jenkins: its architecture diagram is hot-linked from another user's repo
- SpringBoot-Jenkins-Kubernetes-Deployment: its README matches a public tutorial
- terraform-aws-deployALBWithASG: its README reads as adapted from a public tutorial
- Text-Recognition and Interior-design AR: small early apps with screenshots only

**Paths:** `/techwiser/` and `/workout-tracker/` are the Pages sites of those repos, and a user site can't serve those paths. So the pages live at `/projects/<slug>/`.
