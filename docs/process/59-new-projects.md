# 59. Four new projects

Added to `scripts/projects.mjs` and built with `scripts/build-projects.mjs`, same structure as the existing projects
(Architecture, Overview, Stack, Links; cards in the projects grid; stack chips via `chipIcon`).

| Page | Repo | Diagram used |
|---|---|---|
| `/projects/springboot-jenkins-kubernetes/` | SpringBoot-Jenkins-Kubernetes-Deployment | `images/Architecture.png` (CI/CD workflow with Jenkins, Maven, SonarQube, Docker Hub, Argo CD, EKS) |
| `/projects/ha-aws-terraform-jenkins/` | HighAvailability_AWS_Terraform_Jenkins | `Architecture/ArchitectureHA.jpg` (workflow: Terraform -> GitHub -> Jenkins -> AWS). The README's architecture diagram is an image hosted in another user's repo (mathesh-me/...), not a file in this repo, so it was not copied. |
| `/projects/alb-asg-terraform/` | terraform-aws-deployALBWithASG | `images/HighLevelWorkFlow.gif`, last frame as a still WebP |
| `/projects/terraform-remote-backend/` | Terraform-remote-backend | `Architecture/Architecture.gif`, last frame as a still WebP |

All four repo diagrams are raster images (PNG/JPG/GIF), not draw.io SVGs, so there was no `light-dark()` to fix.
Each was converted to `-1000.webp` and `-2000.webp` in `assets/img/diagrams/`, and the sizes were added to
`scripts/diagram-sizes.json`. The two GIF diagrams are captioned "(a still frame of the animated diagram)".

Facts were taken from each repo's README, Jenkinsfile, manifests, Dockerfile and Terraform files. Where the README and
the code disagree, the code was used: the HA README says the EC2 instances are in private subnets, but `subnets.tf`
sets `map_public_ip_on_launch = true` and names them web subnets, so the page does not claim private subnets.
The ALB/ASG README says SSH is allowed only from a specific subnet, but `vars/dev/alb-asg.tfvars` allows port 22 from
`0.0.0.0/0`, so the page only says "plus SSH".

Maven and SonarQube have no icon in the site's icon set, so their chips use the plain dot, like other unbranded items.

The diagrams open in the lightbox like the other project pages.
Prev/next links on MyCampus and TechVisor changed because the project list grew.

Checks: html-validate clean; axe 0 on the new pages at 1440/390, light/dark, closed and with the lightbox open, and on the grid.
Linkinator on the local server reported 404 only for the canonical URLs of the four new pages, which point at the live
site and did not exist until the deploy; the local pages themselves return 200.
