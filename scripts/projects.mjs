// Project data for the portfolio grid and the /projects/<slug>/ pages.
// Facts come from each repo's README, code and config. Run: node scripts/build-projects.mjs
const gh = (r) => 'https://github.com/EMAYAN08/' + r;

export const projects = [
{
  slug: 'techvisor', name: 'TechVisor', mark: 'TV', status: 'TestFlight beta', tag: 'Expo · Node', tags: ['mobile', 'cloud'],
  card: 'Paste two product links from Canadian retailers and get specs, an AI summary and side-by-side trade-offs.',
  stackLine: 'Expo · Express · LLM',
  overview: [
    'TechVisor is an iPhone app for comparing two tech products before you buy. Paste two Best Buy Canada or Amazon.ca links, or scan a barcode, and it pulls the specs, lines them up side by side and writes a short AI summary of the trade-offs.',
    'The app is Expo (React Native) with Zustand for state. A Node and Express API, packaged with Docker and deployed on Render, does the heavy lifting: a scrape pipeline that tries Best Buy\u2019s product API, then the page HTML, then Jina Reader, then an optional Python scraper, followed by spec enrichment and an OpenAI or Gemini summary.'
  ],
  points: ['Compare by URL, barcode or QR code', 'A fallback scraping chain, so one blocked source doesn\u2019t break a comparison', 'OpenAI or Gemini, switched with one environment variable', 'Export a comparison as a PDF', 'Unit, integration and end-to-end tests with Vitest'],
  stack: [['Expo','expo'],['React Native','react'],['TypeScript','typescript'],['Node.js','nodedotjs'],['Express','express'],['Python','python'],['FastAPI','fastapi'],['Docker','docker'],['Render','render'],['Gemini','googlegemini'],['OpenAI','openai']],
  links: [['code', gh('techwiser')], ['site', 'https://emayan08.github.io/techwiser/']],
  diagram: { kind: 'svg', id: 'techvisor' },
  caption: 'Drawn from the code: <code>mobile/</code>, <code>server/src/</code>, <code>scraper-service/</code> and <code>render.yaml</code>. The repo has no architecture diagram of its own.'
},
{
  slug: 'trackhit', name: 'TrackHit', mark: 'TH', status: 'On the App Store', tag: 'Local-first', tags: ['mobile'],
  card: 'A private workout logger. Routines, sets, rest timers and progress stay on your phone. No account, no ads.',
  stackLine: 'Expo · React Native · Swift',
  overview: [
    'TrackHit is a workout logger for iPhone that keeps everything on the device. Build routines, log sets with a custom keypad and a rest timer, then look back through a history calendar and charts for consistency, strength and duration.',
    'There is no server, no sign-in and no analytics SDK. Workouts live in AsyncStorage, a small Swift module drives a Live Activity during a session, and a WidgetKit widget reads a consistency summary from a shared App Group. A JSON backup can be exported or imported through the share sheet.'
  ],
  points: ['Routines, sessions, rest days and a rest timer with local notifications', 'History calendar and profile charts', 'A Live Activity and a consistency widget written in Swift', 'JSON backup export and import', 'Light and dark themes, with a chart colour you pick'],
  stack: [['Expo','expo'],['React Native','react'],['Swift','swift'],['AsyncStorage',null],['WidgetKit',null],['GitHub Pages','githubpages']],
  links: [['store', 'https://apps.apple.com/ca/app/trackhit/id6813176338'], ['site', 'https://emayan08.github.io/workout-tracker/'], ['code', gh('workout-tracker')]],
  diagram: { kind: 'svg', id: 'trackhit' },
  caption: 'Drawn from the code: <code>frontend/src/</code>, <code>frontend/modules/</code> and <code>frontend/targets/widget/</code>. The repo\u2019s <code>backend/</code> folder is an older REST API that the 1.0 app doesn\u2019t call, so it isn\u2019t shown.'
},
{
  slug: 'clusterscan', name: 'ClusterScan', mark: 'CS', status: 'Kubernetes operator', tag: 'Go', tags: ['devops', 'kubernetes'],
  card: 'A ClusterScan CRD and controller that runs cluster-wide security and compliance scans as Jobs or CronJobs.',
  stackLine: 'Go · controller-runtime',
  overview: [
    'ClusterScan is a Kubernetes operator that adds a ClusterScan custom resource. You describe a scan as a job template, optionally with a schedule, and the controller turns it into a one-off Job or a recurring CronJob that it owns.',
    'The reconcile loop fetches the ClusterScan, decides between a Job and a CronJob, creates or updates it with an owner reference so it is garbage-collected with the scan, and writes the last run time and result back to the resource\u2019s status.'
  ],
  points: ['Custom resource with spec and status', 'One-time Jobs and scheduled CronJobs', 'Owner references, so deleting a scan cleans up its jobs', 'RBAC so the controller can watch and manage jobs', 'Go with controller-runtime, shipped as a container image'],
  stack: [['Go','go'],['Kubernetes','kubernetes'],['Docker','docker']],
  links: [['code', gh('clusterscan-operator')]],
  diagram: { kind: 'img', file: 'clusterscan', path: 'Documentation/NewArchitectutre.jpg', repo: 'clusterscan-operator',
    alt: 'Workflow diagram: users create or update a ClusterScan custom resource with kubectl; the API server validates it against the CRD; the ClusterScan controller, granted permissions by RBAC, watches for changes and runs reconcile logic that fetches the ClusterScan, finds the job type, creates or updates Jobs and updates status; the result is either a CronJob on a schedule or a one-time Job, each running a Pod, and the ClusterScan status is updated.' }
},
{
  slug: 'product-availability-tracker', name: 'Product Availability Tracker', mark: 'PA', status: 'Serverless', tag: 'Azure · Python', tags: ['cloud', 'azure', 'web'],
  card: 'Azure Functions, Cosmos DB and Entra ID: add a product URL and your size, get an email when it\u2019s back.',
  stackLine: 'React · Azure Functions · Cosmos DB',
  overview: [
    'A web app that watches product pages for you. Sign in, add a product URL and the size you want, and you get an email when it comes back in stock.',
    'A React front end on Azure Static Web Apps signs users in with Entra ID (MSAL). Python Azure Functions expose a CRUD API that checks the JWT on every request and stores products in Cosmos DB. A timer-triggered function scrapes each page with BeautifulSoup and sends the email through Azure Communication Services.'
  ],
  points: ['Entra ID sign-in, with the JWT checked on every API call', 'CRUD API on Azure Functions (Python)', 'Timer-triggered availability checks', 'Email alerts through Azure Communication Services', 'A step-by-step Azure Portal guide in <code>docs/</code>'],
  stack: [['React','react'],['Python','python'],['Azure Functions','az'],['Cosmos DB','cosmosdb'],['Entra ID','entra']],
  links: [['code', gh('ProductAvailabilityTracker')]],
  // same as Static Website on Azure: the draw.io SVG's light-dark() light values are mostly black/white and its dark
  // values are the coloured ones GitHub shows in dark mode; the site file is baked from the kept original by
  // scripts/fix-azure-diagram.mjs.
  diagram: { kind: 'img', svgFile: 'product-availability-tracker.svg', svgNote: 'shown with its dark-mode colours', capText: 'Architecture diagram (animated)', w: 1870, h: 1020, path: 'architecture/Azure-Basic-Template-serverless.svg', ref: '5251f6d43a89c267bbea0a816199a038ffc35c70', repo: 'ProductAvailabilityTracker',
    alt: 'Azure architecture inside a subscription and resource group. Users sign in to a Static Web App through Entra ID, which returns a JWT token. The frontend makes REST API calls to products_api, an Azure Function on an App Service Plan, which reads and writes Cosmos DB. The availability_checker function reads product data from Cosmos DB, sends logs to Application Insights and calls Azure Communication Service, which sends email to users.' }
},
{
  slug: 'azure-3-tier', name: 'Azure 3-Tier Architecture', mark: '3T', status: 'Infrastructure as code', tag: 'Terraform · Azure', tags: ['cloud', 'azure', 'iac'],
  card: 'Terraform for private web and app tiers behind Application Gateway, a bastion host and MySQL Flexible Server.',
  stackLine: 'Terraform · Azure · MySQL',
  overview: [
    'A Terraform project that stands up a classic three-tier web app on Azure for dev and test. Only the Application Gateway and a bastion host have public IPs; the web and app VMs and the database stay private.',
    'User traffic goes from the internet to the Application Gateway, then a web VM on port 80, an internal load balancer on port 3000, an app VM and MySQL Flexible Server on 3306. Admins SSH in through the bastion. Each tier has its own subnet and network security group, and cloud-init bootstraps the VMs.'
  ],
  points: ['A VNet with five subnets and three NSGs', 'Application Gateway v2 in front, an internal load balancer between tiers', 'MySQL Flexible Server with private VNet integration', 'Service principal auth through <code>ARM_*</code> environment variables', 'cloud-init templates for VM bootstrap'],
  stack: [['Terraform','terraform'],['Azure','az'],['MySQL','mysql']],
  links: [['code', gh('3Tier-WebApplication-Architecture-Azure')]],
  // Azure 3-Tier now uses a redesigned animated SVG diagram (assets/img/diagrams/azure-3-tier.svg, committed directly).
  diagram: { kind: 'img', svgFile: 'azure-3-tier.svg', capText: 'Architecture diagram (animated)', w: 2394, h: 1328, path: 'ArchitectureDiagram.jpg', repo: '3Tier-WebApplication-Architecture-Azure',
    alt: 'Azure resource group diagram: a virtual network with a bastion host subnet, an Application Gateway subnet, web and app subnets across two zones with VMs, an internal load balancer between the web and app tiers, and a data subnet with a private endpoint to MySQL Flexible Server; users enter through the Application Gateway and the admin through the bastion.' }
},
{
  slug: 'trivia-titans', name: 'Trivia Titans', mark: 'TT', status: 'Team project', tag: 'AWS · GCP', tags: ['cloud', 'aws', 'gcp', 'web'],
  card: 'A real-time team trivia game split across AWS and Google Cloud, with Lambda and DynamoDB on one side and Cloud Functions and Firestore on the other.',
  stackLine: 'React · AWS · Google Cloud',
  overview: [
    'Trivia Titans is a multi-cloud trivia game built as a team project. Players form teams, join live games with adaptive questions, chat, and climb personalised leaderboards.',
    'The React front end talks to services on both clouds: Firebase for sign-in; DynamoDB, Lambda, SQS, SNS, API Gateway and S3 on AWS, with Comprehend to tag questions and Lex for a help chatbot; and Cloud Functions, Cloud Run, Firestore and BigQuery on Google Cloud, with Looker Studio dashboards for engagement.'
  ],
  points: ['Real-time team games and chat', 'Question tagging with AWS Comprehend', 'A Lex chatbot for in-game help', 'Leaderboards and analytics with BigQuery and Looker Studio', 'Infrastructure in CloudFormation'],
  stack: [['React','react'],['AWS','aws'],['Google Cloud','googlecloud'],['Firebase','firebase'],['DynamoDB','dynamodb']],
  links: [['code', gh('TriviaGame-MultiCloud-FullStack-Application')]],
  // Trivia Titans now uses a redesigned animated SVG diagram (assets/img/diagrams/trivia-titans.svg, committed directly).
  diagram: { kind: 'img', svgFile: 'trivia-titans.svg', capText: 'Architecture diagram (animated)', w: 2594, h: 3370, path: 'Screenshots/FinalArchitecture.png', repo: 'TriviaGame-MultiCloud-FullStack-Application',
    alt: 'Trivia Titans architecture: users open the React front end, which is deployed from Container Registry to Cloud Run. After Admin Login, the Admin Module (Module 7) calls API Gateway and Admin Lambdas, which run database operations on GCP Firestore, send gameplay data to Looker Studio, and, when the operation is Add Question, call the Question Tag Module (Module 9); it gets question tags through API Gateway and a Get Question Tags Lambda that sends question text to the GCP Natural Language API and gets analyzed entities back. After User Login: User Authentication signs up through Google or Facebook, or registers and logs in through AWS Cognito, with security questions checked by Cloud Functions against Firestore, ending at Login Successful; Profile Management and Team management use API Gateway, Lambda and DynamoDB, and team updates publish to SNS for email notifications; Trivia Lobby browses games data through API Gateway and Lambdas to join and start a game; In-Game Experience sends real-time scores and chat through API Gateway websockets, Lambdas and DynamoDB tables, gets questions from Cloud Run, has a Submit Answer Lambda that updates the score database, and stores scores through API Gateway for Leaderboard and a Lambda that feeds a Cloud Function, Firestore, BigQuery and Looker, and DynamoDB with a Lambda that sends game stats; LeaderBoard fetches leaderboard data through the same API Gateway; Reminders and Notification publish through API Gateway, Lambda and SNS to email; and the Virtual Assistant uses an API Gateway websocket, Lambdas and AWS Lex with a DynamoDB table of team scores.' }
},
{
  slug: 'pizzaman', name: 'PizzaMan on AWS', mark: 'PM', status: 'Cloud architecture', tag: 'AWS', tags: ['cloud', 'aws', 'web', 'cicd'],
  card: 'A React pizza-ordering app architected on AWS, from CloudFront and WAF at the edge to Lambda, DynamoDB and Cognito, shipped with CodePipeline.',
  stackLine: 'React · Redux · AWS',
  overview: [
    'PizzaMan is an online pizza-ordering site built to practise designing a full AWS architecture around a single-page app, checked against the AWS Well-Architected Framework.',
    'The React, React Router and Redux front end is built by CodeCommit, CodeBuild and CodePipeline and served from S3 through CloudFront, with Route 53, ACM and WAF in front. Lambda, an Application Load Balancer and a VPC run the back end, DynamoDB stores the data and Cognito handles sign-in. CloudFormation describes the stack.'
  ],
  points: ['Edge: CloudFront, Route 53, ACM and WAF', 'CI/CD: CodeCommit, CodeBuild and CodePipeline', 'Back end: Lambda, ALB and VPC, with DynamoDB', 'Sign-in with Cognito', 'Reviewed against the Well-Architected pillars'],
  stack: [['React','react'],['Redux','redux'],['AWS','aws'],['DynamoDB','dynamodb']],
  links: [['code', gh('PizzaManTermProject')]],
  diagram: { kind: 'img', file: 'pizzaman', path: 'Screenshots/ca2.jpg', repo: 'PizzaManTermProject',
    alt: 'AWS architecture: a developer commits to CodeCommit, CodeBuild and CodePipeline build the static site into S3; client users reach the site through Route 53, CloudFront, ACM and WAF; Lambda functions and Application Load Balancers run in two availability zones inside a VPC; DynamoDB stores data and Cognito validates JWTs.' }
},
{
  slug: 'bstore', name: 'BStore', mark: 'BS', status: 'Mobile · serverless', tag: 'React Native · AWS', tags: ['mobile', 'cloud', 'aws'],
  card: 'A beauty-products shopping app in React Native, backed by Cognito, API Gateway, Lambda, Step Functions, DynamoDB, S3 and SNS.',
  stackLine: 'React Native · Expo · AWS',
  overview: [
    'BStore is a cross-platform shopping app for a beauty products store, built with React Native and Expo on top of AWS serverless services.',
    'Users sign in with Cognito. Product details live in DynamoDB and images in S3. Cart and wishlist actions go through API Gateway to Lambda functions coordinated by Step Functions, and DynamoDB Streams with SNS send notifications. The back end is described in CloudFormation templates.'
  ],
  points: ['Cognito sign-in', 'Cart and wishlist workflow on Step Functions and Lambda', 'DynamoDB for products, S3 for images', 'Notifications through DynamoDB Streams and SNS', 'CloudFormation templates for Cognito, the database, Lambda, SNS and Step Functions'],
  stack: [['React Native','react'],['Expo','expo'],['AWS','aws'],['DynamoDB','dynamodb']],
  links: [['code', gh('BStore-Cloud-native-Hybrid-Mobile-Application')]],
  diagram: { kind: 'img', file: 'bstore', path: 'architecture.png', repo: 'BStore-Cloud-native-Hybrid-Mobile-Application',
    alt: 'AWS architecture: BStore mobile app users authenticate with Cognito, get images from an S3 bucket and product data from DynamoDB tables, and call an API Gateway REST API for cart and wishlist operations; a Step Functions state machine routes to Lambda functions that put, get and delete items; DynamoDB Streams trigger a notify function that publishes to an SNS topic, which sends emails.' }
},
{
  slug: 'static-website-azure', name: 'Static Website on Azure', mark: 'SW', status: 'CI/CD', tag: 'Azure DevOps', tags: ['cloud', 'azure', 'cicd', 'devops', 'web'],
  card: 'A static site on Azure Storage behind Azure CDN, deployed by an Azure DevOps pipeline that uploads the files and purges the CDN cache.',
  stackLine: 'Azure Storage · CDN · DevOps',
  overview: [
    'A small, complete setup for hosting a static website on Azure with automated deploys.',
    'An Azure CLI bash script provisions the infrastructure. Every push to GitHub triggers an Azure DevOps pipeline that uploads the site to an Azure Storage account and purges the CDN cache, and Azure CDN serves the latest files to visitors.'
  ],
  points: ['Infrastructure provisioned with the Azure CLI', 'Push-to-deploy pipeline in Azure DevOps', 'CDN cache purge on every deploy', 'Azure Storage as the CDN origin'],
  stack: [['Azure','az'],['Bash','gnubash'],['Azure DevOps','azuredevops']],
  links: [['code', gh('Static-Web-App-Azure')]],
  // the repo SVG colours its borders and arrows with light-dark(); its light values are black/white, its dark values are
  // the coloured ones (blue, red, green) seen on GitHub in dark mode. The site file is a fixed copy with the dark values
  // baked in (scripts/fix-azure-diagram.mjs), so it looks the same in both site themes.
  // Static Website on Azure now uses a redesigned animated SVG diagram (assets/img/diagrams/static-website-azure.svg, committed directly).
  diagram: { kind: 'img', svgFile: 'static-website-azure.svg', capText: 'Architecture diagram (animated)', w: 2260, h: 1304, path: 'images/az-static-web-animated.svg', repo: 'Static-Web-App-Azure',
    alt: 'Azure diagram: a bash script of Azure CLI commands provisions a resource group with Azure CDN and a storage account; a developer pushes code to GitHub, which triggers an Azure DevOps pipeline that pulls the repo and deploys the static files to storage; Azure CDN pulls from the storage origin and serves web content to users.' }
},
{
  slug: 'fintrack', name: 'FinTrack', mark: 'FT', status: 'Full stack', tag: 'Spring Boot · React', tags: ['web'],
  card: 'A personal finance tracker: accounts, custom categories, incomes and expenses in charts, with a mock bank API feeding transactions.',
  stackLine: 'React · Spring Boot · MySQL',
  overview: [
    'FinTrack keeps track of money across several bank accounts. You add accounts and your own expense categories, and it charts incomes and expenses by category.',
    'A React front end (MUI, React Router, Redux with thunk, axios and Chart.js) talks to a Spring Boot REST API on Java 17. Spring Security with JWT protects the API, controllers and services sit on Spring Data JPA repositories, and MySQL stores the data. A built-in mock bank API supplies balances and transactions after sign-in.'
  ],
  points: ['JWT authentication with Spring Security', 'Accounts, categories, incomes and expenses', 'Charts with Chart.js', 'Mock bank endpoints for balances and transactions', 'Unit and integration tests'],
  stack: [['React','react'],['Redux','redux'],['MUI','mui'],['Chart.js','chartdotjs'],['Spring Boot','springboot'],['Spring Security','springsecurity'],['Java','openjdk'],['MySQL','mysql']],
  links: [['code', gh('FinTrack')]],
  diagram: { kind: 'svg', id: 'fintrack' },
  caption: 'Drawn from the code: <code>frontend/src/</code>, <code>backend/src/main/java/</code> and <code>backend/pom.xml</code>. The repo has screenshots but no architecture diagram.'
},
{
  slug: 'mycampus', name: 'MyCampus', mark: 'MC', status: 'Team project', tag: 'Android · Kotlin', tags: ['mobile'],
  card: 'A campus safety app for students: SOS alerts, incident and accessibility reports, maps, bus times and weather.',
  stackLine: 'Kotlin · Room · Retrofit',
  overview: [
    'MyCampus is an Android app built as a team project to make campus life safer and easier: one place for emergency contacts, a panic button, incident and accessibility reports, maps, transit times and university resources.',
    'It\u2019s written in Kotlin with activities and fragments. Room stores users, reports, requests and cached data on the device. Retrofit with OkHttp calls OpenWeatherMap for the weather and an AWS Lambda function URL for bus timings. The SOS screen uses SMS, phone and share intents, and maps use the Google Maps SDK with the fused location provider.'
  ],
  points: ['SOS with SMS, call and share', 'Incident and accessibility reports, with history', 'Google Maps and live location', 'Bus timings from an AWS Lambda endpoint', 'Weather from OpenWeatherMap, cached in Room'],
  stack: [['Kotlin','kotlin'],['Android','android'],['Room',null],['Retrofit',null],['Google Maps','googlemaps']],
  links: [['code', gh('MyCampus')]],
  diagram: { kind: 'svg', id: 'mycampus' },
  caption: 'Drawn from the code: <code>app/src/main/java/</code> and <code>app/build.gradle</code>. The repo has screenshots but no architecture diagram.'
},
{
  slug: 'springboot-jenkins-kubernetes', name: 'Spring Boot CI/CD with Jenkins', mark: 'JK', status: 'CI/CD', tag: 'Jenkins · Kubernetes', tags: ['cicd', 'devops', 'kubernetes'],
  card: 'A Jenkins pipeline that builds a Spring Boot app with Maven, scans it with SonarQube, pushes a Docker image and updates the Kubernetes manifest for Argo CD.',
  stackLine: 'Jenkins · Maven · Argo CD',
  overview: [
    'A CI/CD pipeline for a Java Spring Boot web app. Jenkins runs it in a Maven Docker agent that mounts the host\u2019s Docker socket, so the same build can create container images.',
    'The Jenkinsfile checks out the code, runs <code>mvn clean package</code>, sends the code to SonarQube for static analysis with a stored token, builds a Docker image tagged with the build number and pushes it to Docker Hub. The last stage replaces the image tag in the Kubernetes deployment manifest and commits it back to Git, where Argo CD picks it up and deploys it to the cluster. The manifests define a Deployment with 2 replicas and a NodePort Service that maps port 80 to the container\u2019s 8080.'
  ],
  points: ['Maven build and package with <code>mvn clean package</code>', 'SonarQube analysis using a Jenkins credential', 'Docker image tagged with the Jenkins build number and pushed to Docker Hub', 'Image tag written into <code>deployment.yml</code> and committed to Git', 'Deployment with 2 replicas, exposed by a NodePort Service'],
  stack: [['Java','openjdk'],['Spring Boot','springboot'],['Maven',null],['Jenkins','jenkins'],['SonarQube',null],['Docker','docker'],['Kubernetes','kubernetes'],['Argo CD','argo']],
  links: [['code', gh('SpringBoot-Jenkins-Kubernetes-Deployment')]],
  diagram: { kind: 'img', file: 'springboot-jenkins-k8s', path: 'images/Architecture.png', repo: 'SpringBoot-Jenkins-Kubernetes-Deployment',
    alt: 'CI/CD diagram: a GitHub webhook starts a Jenkins CI job; Maven packages the Spring Boot app, SonarQube runs a quality check, tests run, the image is pushed to Docker Hub, and a shell script in the Jenkinsfile updates the image tag in the Kubernetes deployment manifest; in the CD workflow Argo CD pulls the manifest and deploys to the Kubernetes cluster on EKS.' }
},
{
  slug: 'ha-aws-terraform-jenkins', name: 'High-Availability AWS with Terraform', mark: 'HA', status: 'Infrastructure as code', tag: 'AWS · Jenkins', tags: ['cloud', 'aws', 'iac', 'cicd', 'devops'],
  card: 'Terraform for a VPC with an Application Load Balancer and an Auto Scaling group across two Availability Zones, deployed or destroyed by a Jenkins pipeline.',
  stackLine: 'Terraform · AWS · Jenkins',
  overview: [
    'Terraform configuration for a highly available web tier on AWS. A VPC (<code>10.0.0.0/16</code>) has two public subnets in <code>us-east-1a</code> and <code>us-east-1b</code>, an internet gateway and a public route table.',
    'An internet-facing Application Load Balancer listens on port 80 and forwards to a target group. An Auto Scaling group (1 to 4 instances, 2 desired) spans both subnets and launches <code>t2.micro</code> instances from a launch template whose user data installs Apache and serves a Hello World page. The load balancer\u2019s security group accepts HTTP from the internet, and the instances accept port 80 only from the load balancer\u2019s security group. Terraform state is stored in an S3 backend.',
    'A Jenkins pipeline checks out the repo and, depending on a Deploy or Destroy parameter, runs <code>terraform init</code>, <code>plan</code> and <code>apply</code>, or <code>terraform destroy</code>, using AWS credentials stored in Jenkins.'
  ],
  points: ['VPC with two public subnets in different Availability Zones', 'Application Load Balancer with an HTTP listener and target group health checks', 'Auto Scaling group from 1 to 4 instances, 2 desired', 'Instance security group allows port 80 only from the load balancer', 'Jenkins pipeline with Deploy and Destroy options', 'Remote state in an S3 backend'],
  stack: [['Terraform','terraform'],['AWS','aws'],['Jenkins','jenkins']],
  links: [['code', gh('HighAvailability_AWS_Terraform_Jenkins')]],
  // Two diagrams: an original cloud architecture drawn from the Terraform code (assets/img/diagrams/ha-aws-terraform-jenkins-architecture.svg,
  // committed directly), then the repo's CI/CD workflow image unchanged.
  diagrams: [
    { kind: 'img', svgFile: 'ha-aws-terraform-jenkins-architecture.svg', capText: 'Cloud architecture (animated)', w: 1880, h: 1730,
      ariaLabel: 'cloud architecture diagram', path: '', repo: 'HighAvailability_AWS_Terraform_Jenkins',
      linkHref: 'https://github.com/EMAYAN08/HighAvailability_AWS_Terraform_Jenkins/tree/HEAD', linkText: 'View the Terraform code', linkSr: 'infrastructure code on GitHub',
      alt: 'AWS architecture drawn from the Terraform code: a user runs terraform apply to provision the resources; inside the AWS Cloud, region us-east-1, a VPC (10.0.0.0/16) with a public route table sending 0.0.0.0/0 to an internet gateway; internet HTTP requests on port 80 pass through the internet gateway to an internet-facing Application Load Balancer (security group alb-sg allows HTTP from anywhere), whose target group with health checks on / forwards to EC2 t2.micro instances running Apache in an Auto Scaling group (min 1, desired 2, max 4) across public subnets 10.0.1.0/24 in us-east-1a and 10.0.2.0/24 in us-east-1b; the instance security group asg-sg allows HTTP only from alb-sg.' },
    { kind: 'img', file: 'ha-aws-terraform-jenkins', path: 'Architecture/ArchitectureHA.jpg', repo: 'HighAvailability_AWS_Terraform_Jenkins',
    alt: 'Workflow diagram: developers write Terraform configuration files as infrastructure as code, commit them to a Git repository, a webhook triggers Jenkins, Jenkins deploys the resources on AWS, and the application is accessible on the web.' }
  ]
},
{
  slug: 'alb-asg-terraform', name: 'ALB with Auto Scaling on AWS', mark: 'AS', status: 'Infrastructure as code', tag: 'Terraform · AWS', tags: ['cloud', 'aws', 'iac'],
  card: 'Reusable Terraform modules for an Application Load Balancer and an Auto Scaling group with target-tracking CPU scaling, security groups and an IAM instance profile.',
  stackLine: 'Terraform modules · AWS',
  overview: [
    'A modular Terraform setup that deploys an Application Load Balancer in front of an Auto Scaling group. The root module in <code>apps/alb-asg</code> calls child modules for the load balancer, the Auto Scaling group, security groups and an IAM policy, with values for dev in <code>vars/dev/alb-asg.tfvars</code>.',
    'The load balancer listens on port 80 and forwards to a target group on port 8080 that uses round robin and health checks on <code>/</code>. The Auto Scaling group is attached to that target group and scales on a target of 50% average CPU. Its launch template sets the AMI, instance type, key pair, a public IP and user data, and attaches an instance profile whose role can write CloudWatch Logs. The load balancer\u2019s security group allows port 80 from anywhere; the instance security group allows port 8080 only from the load balancer\u2019s security group, plus SSH.'
  ],
  points: ['Root module calling reusable child modules', 'ALB listener on port 80, target group on port 8080 with round robin', 'Target tracking scaling on average CPU utilization', 'Separate security groups for the load balancer and the instances', 'IAM role and instance profile for CloudWatch Logs', 'Health checks on the target group'],
  stack: [['Terraform','terraform'],['AWS','aws']],
  links: [['code', gh('terraform-aws-deployALBWithASG')]],
  // ALB with Auto Scaling on AWS now uses a redesigned animated SVG diagram (assets/img/diagrams/alb-asg-terraform.svg, committed directly).
  diagram: { kind: 'img', svgFile: 'alb-asg-terraform.svg', capText: 'Architecture diagram (animated)', w: 1880, h: 1886, path: 'images/HighLevelWorkFlow.gif', repo: 'terraform-aws-deployALBWithASG',
    alt: 'AWS architecture: users reach a domain through Route 53 and an internet gateway into a VPC; an Application Load Balancer in the public subnets, protected by a security group, distributes traffic with round robin to EC2 instances in an Auto Scaling group across private subnets, each behind a security group.' }
},
{
  slug: 'terraform-remote-backend', name: 'Terraform Remote State', mark: 'RS', status: 'Infrastructure as code', tag: 'Terraform · AWS', tags: ['cloud', 'aws', 'iac'],
  card: 'Storing Terraform state remotely in an S3 bucket with versioning, and locking it with a DynamoDB table, built up step by step.',
  stackLine: 'Terraform · S3 · DynamoDB',
  overview: [
    'A step-by-step setup for Terraform remote state on AWS, in six small configurations.',
    '<code>01-s3</code> creates the S3 bucket that holds the state and turns on versioning. <code>02-dynamodb</code> creates a DynamoDB table with <code>LockID</code> as its key for state locking. <code>03-ec2</code> creates a test EC2 instance with local state, <code>04-ec2-static-backend</code> moves that state to the S3 backend with encryption and the lock table, and <code>05</code> and <code>06</code> use a partial <code>backend "s3"</code> block whose settings are passed at <code>terraform init</code> or from a <code>backend.hcl</code> file.'
  ],
  points: ['S3 bucket for state with versioning enabled', 'DynamoDB lock table keyed by <code>LockID</code>, pay-per-request', 'S3 backend with encryption and a state key per environment', 'Partial backend configuration filled in at init or from <code>backend.hcl</code>'],
  stack: [['Terraform','terraform'],['AWS','aws'],['DynamoDB','dynamodb']],
  links: [['code', gh('Terraform-remote-backend')]],
  // Terraform Remote State now uses a redesigned animated SVG diagram (assets/img/diagrams/terraform-remote-backend.svg, committed directly).
  diagram: { kind: 'img', svgFile: 'terraform-remote-backend.svg', capText: 'Architecture diagram (animated)', w: 1840, h: 1258, path: 'Architecture/Architecture.gif', repo: 'Terraform-remote-backend',
    alt: 'Remote state diagram: a developer or CI/CD tool runs Terraform commands; Terraform acquires a lock in a DynamoDB table, reads the state file from an S3 bucket that is encrypted and versioned, provisions or updates resources on AWS, updates the state file and releases the lock; locking prevents conflicts and race conditions when multiple users run the same configuration.' }
},
];

// Hand-placed diagram layouts (viewBox units). Every box maps to real code or config.
export const diagrams = {
techvisor: { w: 960, h: 640, title: 'TechVisor architecture',
  desc: 'An Expo iPhone app with compare, scanner, Zustand stores, results with PDF export and settings screens calls an Express API on Render over HTTPS. The API routes requests to a scrape pipeline, a compare pipeline and a barcode lookup. The scrape pipeline fetches retailer pages from Best Buy Canada and Amazon.ca, falls back to Jina Reader and an optional Python scraper built with FastAPI and Scrapling; the compare pipeline calls OpenAI or Gemini; barcode lookup queries UPC databases. Settings link to the privacy, terms and support pages on GitHub Pages.',
  groups: [[20,40,250,500,'iPhone · Expo app'],[320,40,320,500,'Render · Docker'],[690,40,250,500,'External services']],
  nodes: [
    ['a1',40,80,210,60,'Compare',['paste two retailer URLs']],
    ['a2',40,160,210,60,'Scanner',['expo-camera · barcode / QR']],
    ['a3',40,240,210,60,'Zustand stores',['comparison · settings · theme']],
    ['a4',40,320,210,60,'Results & PDF',['side by side · expo-print']],
    ['a5',40,400,210,60,'Settings',['privacy · terms · support']],
    ['b1',340,80,280,86,'Express API',['Node · TypeScript','/api/compare · /scrape · /specs','/api/barcode · /health']],
    ['b2',380,200,240,62,'Scrape pipeline',['Best Buy API → page HTML','→ Jina → Python']],
    ['b3',380,300,240,60,'Compare pipeline',['spec enrichment · AI summary']],
    ['b4',380,390,240,60,'Barcode lookup',['UPC → product match']],
    ['c1',705,80,225,60,'Retailer sites',['Best Buy Canada · Amazon.ca'],1],
    ['c2',705,160,225,60,'Jina Reader',['page-to-text fallback'],1],
    ['c3',705,240,225,66,'Python scraper',['FastAPI · Scrapling','optional, PYTHON_SCRAPER_URL'],1],
    ['c4',705,326,225,60,'OpenAI or Gemini',['picked by LLM_PROVIDER'],1],
    ['c5',705,406,225,60,'UPC databases',['UPCitemdb · Open*Facts · go-upc'],1],
    ['d1',40,572,210,52,'GitHub Pages',['/techwiser site'],1]
  ],
  edges: [
    {p:[[250,110],[300,110],[300,112],[340,112]], l:'HTTPS', lx:296, ly:100},
    {p:[[250,190],[300,190],[300,140],[340,140]]},
    {p:[[145,460],[145,572]], l:'links', lx:170, ly:520},
    {p:[[360,166],[360,231],[380,231]]},
    {p:[[360,231],[360,330],[380,330]]},
    {p:[[360,330],[360,420],[380,420]]},
    {p:[[620,231],[660,231],[660,110],[705,110]]},
    {p:[[620,231],[670,231],[670,190],[705,190]]},
    {p:[[620,231],[680,231],[680,273],[705,273]]},
    {p:[[620,330],[665,330],[665,356],[705,356]]},
    {p:[[620,420],[665,420],[665,436],[705,436]]}
  ] },
trackhit: { w: 960, h: 560, title: 'TrackHit architecture',
  desc: 'Everything runs on the iPhone. The Expo app with routines, session, history and profile screens uses WorkoutContext for session state, which saves through db/store.js into AsyncStorage, the only data store. The app schedules local notifications for the rest timer and starts and updates a Live Activity through a Swift native module, which writes to App Group defaults that the WidgetKit consistency widget reads. A JSON backup can be exported or imported through the share sheet. The GitHub Pages website holds no app data.',
  groups: [[20,40,720,480,'iPhone · on device only'],[770,40,170,480,'Outside the app']],
  nodes: [
    ['a1',40,80,280,72,'Expo app',['React Native · Expo SDK 57','routines · session · history · profile']],
    ['a2',40,190,280,60,'WorkoutContext',['session state · rest timer']],
    ['a3',40,290,280,60,'db/store.js',['routines · workouts · settings']],
    ['a4',40,390,280,60,'AsyncStorage',['the only data store']],
    ['a5',410,80,310,60,'Local notifications',['expo-notifications · rest timer']],
    ['a6',410,190,310,60,'Live Activity module',['Swift · ActivityKit']],
    ['a7',410,290,310,60,'App Group defaults',['group.com.trackhit.app']],
    ['a8',410,390,310,60,'Consistency widget',['Swift · WidgetKit']],
    ['c1',785,180,140,80,'JSON backup',['export / import','share sheet · Files'],1],
    ['c2',785,380,140,80,'GitHub Pages',['site · privacy','no app data'],1]
  ],
  edges: [
    {p:[[180,152],[180,190]]},
    {p:[[180,250],[180,290]], l:'save / load', lx:224, ly:274},
    {p:[[180,350],[180,390]]},
    {p:[[320,110],[410,110]], l:'schedules', lx:365, ly:100},
    {p:[[320,220],[410,220]], l:'starts', lx:385, ly:210},
    {p:[[565,250],[565,290]], l:'writes', lx:593, ly:274},
    {p:[[565,350],[565,390]], l:'reads', lx:591, ly:374},
    {p:[[320,320],[345,320],[345,166],[755,166],[755,220],[785,220]], l:'backup', lx:600, ly:160}
  ] },
mycampus: { w: 960, h: 580, title: 'MyCampus architecture',
  desc: 'An Android app written in Kotlin. Activities and fragments for home, SOS, help, maps, transit, news, resources, account and alerts use a Room database for users, incidents, accessibility requests, todos, weather and timings, and a TimingViewModel with a repository that calls Retrofit and OkHttp. Retrofit fetches bus timings from an AWS Lambda function URL and weather from OpenWeatherMap. Maps use the Google Maps SDK with the fused location provider, SOS uses SMS, call and share intents, and a WebView shows dal.ca news and resources.',
  groups: [[20,40,600,500,'Android app · Kotlin'],[670,40,270,500,'External']],
  nodes: [
    ['a1',40,80,560,72,'Activities & fragments',['home · SOS · help · maps · transit','news · resources · account · alerts']],
    ['a2',40,200,260,72,'Room database',['users · incidents · accessibility','todos · weather · timings']],
    ['a3',340,200,260,72,'TimingViewModel',['TimingRepository']],
    ['a4',340,320,260,60,'Retrofit + OkHttp',['Gson converter']],
    ['a5',40,320,260,60,'Google Maps SDK',['fused location provider']],
    ['a6',40,430,260,60,'SOS intents',['SmsManager · call · share']],
    ['a7',340,430,260,60,'WebView',['dal.ca news · resources']],
    ['c1',690,200,230,60,'OpenWeatherMap',['weather API'],1],
    ['c2',690,320,230,60,'AWS Lambda URL',['bus timings'],1],
    ['c3',690,430,230,60,'dal.ca pages',['news · academics · campus life'],1]
  ],
  edges: [
    {p:[[170,152],[170,200]], l:'DAOs', lx:196, ly:180},
    {p:[[470,152],[470,200]]},
    {p:[[470,272],[470,320]]},
    {p:[[600,350],[690,350]], l:'GET /', lx:668, ly:364},
    {p:[[600,340],[645,340],[645,230],[690,230]]},
    {p:[[320,152],[320,350],[300,350]]},
    {p:[[320,350],[320,460],[300,460]]},
    {p:[[320,460],[340,460]]},
    {p:[[600,460],[690,460]]}
  ] },
fintrack: { w: 960, h: 520, title: 'FinTrack architecture',
  desc: 'A React single-page app with MUI, React Router, Redux with thunk, axios and Chart.js sends requests with a JWT to a Spring Boot API on Java 17. A Spring Security JWT filter guards REST controllers for authentication, users, accounts, categories, incomes and expenses, and a mock bank API for balances and transactions. Controllers call services, which use Spring Data JPA repositories backed by MySQL.',
  groups: [[20,40,240,440,'Browser'],[310,40,420,440,'Spring Boot API · Java 17'],[770,40,170,440,'Database']],
  nodes: [
    ['a1',40,80,200,96,'React SPA',['MUI · React Router','Redux + thunk · axios','Chart.js charts']],
    ['b1',330,80,380,60,'Security filter',['Spring Security · JWT']],
    ['b2',330,180,180,86,'REST controllers',['/authenticate · users','accounts · categories','incomes · expenses']],
    ['b3',530,180,180,86,'Mock bank API',['/mock-account/balance','/transactions/expenses','/transactions/incomes']],
    ['b4',330,300,180,60,'Services',['validation · balances']],
    ['b5',330,390,380,60,'Spring Data JPA',['repositories']],
    ['c1',785,380,140,80,'MySQL',['users · accounts','incomes · expenses'],1]
  ],
  edges: [
    {p:[[240,120],[290,120],[290,110],[330,110]], l:'JWT', lx:288, ly:100},
    {p:[[420,140],[420,180]]},
    {p:[[620,140],[620,180]]},
    {p:[[420,266],[420,300]]},
    {p:[[420,360],[420,390]]},
    {p:[[710,420],[785,420]], l:'JDBC', lx:748, ly:410}
  ] }
};

// Filter pills under the Projects heading on the home page, in display order. A pill is only rendered
// when at least one project lists its id in tags.
export const filterTags = [
  ['cloud', 'Cloud'], ['aws', 'AWS'], ['azure', 'Azure'], ['gcp', 'GCP'], ['cicd', 'CI/CD'],
  ['devops', 'DevOps'], ['iac', 'IaC / Terraform'], ['kubernetes', 'Kubernetes'], ['mobile', 'Mobile'], ['web', 'Web'],
];
