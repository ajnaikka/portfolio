"use strict";
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const iconKeys=["kubernetes","istio","argocd","terraform","jenkins","git","docker","prometheus","grafana","helm","githubactions","python","linux","ansible","postgresql","redis","kyverno","opentelemetry","loki","karpenter","keda","envoygateway","envoy","nats","kserve","bash","azuredevops","dvc"];
const names={aws:"AWS",kubernetes:"Kubernetes",istio:"Istio",argocd:"Argo CD",terraform:"Terraform",jenkins:"Jenkins",git:"Git",docker:"Docker",prometheus:"Prometheus",grafana:"Grafana",helm:"Helm",githubactions:"GitHub Actions",llmd:"llm-d",python:"Python",linux:"Linux",ansible:"Ansible",postgresql:"PostgreSQL",redis:"Redis",kyverno:"Kyverno",opentelemetry:"OpenTelemetry",loki:"Grafana Loki",karpenter:"Karpenter",keda:"KEDA",envoygateway:"Envoy Gateway",envoy:"Envoy",nats:"NATS",kserve:"KServe",bash:"Bash",azuredevops:"Azure DevOps",dvc:"DVC","aws:cloudformation":"AWS CloudFormation"};
function brandIcon(key,cls=""){let path=key==="aws"?"assets/amazonwebservices.svg":key==="llmd"?"assets/llm-d.png":key.startsWith("aws:")?"assets/aws/"+key.slice(4)+".svg":iconKeys.includes(key)?"assets/"+key+".svg":null;return path?'<img src="'+path+'" class="'+cls+'" alt="" decoding="async">':'<span class="'+cls+'">'+key+'</span>'}
const projects=[
{title:"Real-time Voice AI Platform",type:"Production AI infrastructure",categories:["ai","platform"],description:"A production conversational voice-AI stack for a private-sector bank, designed for restricted-network environments and real-time sessions.",tags:["AWS EKS","LiveKit","WebRTC / SIP","Karpenter","Istio"],nodes:[["◎","SIP / WebRTC","Voice"],["aws:eks","EKS","Microservices"],["istio","Istio","Routing"],["grafana","Observability","Tracing"]],metric:"Production bank deployment",detail:"Engineered and deployed the cloud-native infrastructure supporting real-time conversational AI in an air-gapped banking environment.",points:["Terraform-provisioned Amazon EKS, deploying LiveKit and related microservices through Argo CD GitOps.","Karpenter and KEDA for elastic capacity; Istio for traffic management.","Prometheus, Grafana and OpenTelemetry to monitor service health and trace requests."]},
{title:"Enterprise AI Gateway",type:"LLMOps & inference",categories:["ai","platform"],description:"A multi-provider inference gateway for secure model access, usage governance, caching and intelligent routing across model backends.",tags:["Bedrock","LLM Routing","Redis","PostgreSQL","ECS"],nodes:[["⌘","AI Clients","API"],["⇄","AI Gateway","Policy"],["redis","Cache","LLM hits"],["✳","Model APIs","Inference"]],metric:"Multi-provider architecture",detail:"Worked on the infrastructure of an enterprise AI gateway supporting centralized model access and governance, including secure environments.",points:["OpenAI-compatible routing across model providers and model endpoints.","Per-team API keys, spend limits, rate limits, guardrails and LLM caching.","Explored self-hosted decision model options for environments without public internet access."]},
{title:"AWS Governance & Security",type:"Cloud platform & SecOps",categories:["cloud","platform"],description:"Centralized controls and automated remediation across a large AWS organization, with guardrails, security telemetry and break-glass workflows.",tags:["Control Tower","SCPs","StackSets","GuardDuty","Security Hub"],nodes:[["aws:organizations","AWS Org","Accounts"],["aws:controltower","Control Tower","Governance"],["aws:securityhub","Security Hub","Findings"],["aws:lambda","Remediation","Automation"]],metric:"34 accounts · 11 regions",detail:"Established centralized governance across a 34-account, 11-region AWS environment and automated security remediation.",points:["Standardized preventive and detective controls with SCPs, Config, GuardDuty and Security Hub.","Built 12 remediation Lambdas covering credential compromise, misconfiguration, isolation and network-change alerts.","CloudFormation StackSets enabled multi-account rollout with break-glass controls and SNS audit trails."]},
{title:"High-throughput NATS",type:"Distributed systems engineering",categories:["cloud","platform"],description:"Optimized persistent messaging infrastructure to sustain high throughput, with automated infrastructure provisioning and cost-conscious storage design.",tags:["NATS","EBS","RAID0","Terraform","AWS"],nodes:[["▤","Publishers","Traffic"],["nats","NATS","Cluster"],["▧","RAID0","Persistence"],["◉","Consumers","Events"]],metric:"100K+ TPS benchmark",detail:"Designed and optimized NATS clusters for sustained messaging throughput on persistent storage.",points:["Benchmarked bottlenecks in persistent storage and tuned EBS RAID0 configurations.","Automated multi-region infrastructure rollouts with reusable Terraform modules.","Balanced performance and infrastructure costs for distributed messaging workloads."]},
{title:"Real-time MLOps Pipeline",type:"Kubernetes ML platform",categories:["ai","platform"],description:"A project that automates the path from code push to live model inference, using versioned training assets and GitOps deployment.",tags:["Kubeflow","KServe","EKS","DVC","Argo CD"],nodes:[["git","Code","Commit"],["githubactions","CI","Pipeline"],["kubernetes","Kubeflow","Training"],["kserve","KServe","Inference"]],metric:"Code-to-inference automation",detail:"Built an MLOps project on Kubernetes to automate the model delivery lifecycle.",points:["Kubeflow Pipelines for training workflows and KServe for inference deployment on EKS.","DVC and Amazon S3 for versioned datasets and model assets.","GitHub Actions and Argo CD GitOps to deliver models through an AWS Application Load Balancer."]},
{title:"MSP Agent Suite",type:"Agentic AI platform",categories:["ai","cloud"],description:"A suite of seven specialized cloud operations agents designed to help managed service providers operate customer AWS environments.",tags:["AWS","Agentic AI","Bedrock AgentCore","Multi-tenancy"],nodes:[["aws","Customer AWS","Accounts"],["◎","MSP agents","7 agents"],["⇄","Unified UI","Selection"],["▤","Findings","Operations"]],metric:"7 specialized agents",detail:"Contributed to an agent suite for MSP cloud operations, with customer-scoped findings and a unified experience.",points:["Seven agents: onboarding, FinOps, DevOps, SRE, Well-Architected, SecOps, and Backup & DR.","Unified portfolio concept for customer selection and account-scoped findings.","Infrastructure deployment, access documentation and security scanning for customer environments."]},
{title:"Medical Imaging Pipeline",type:"Cloud-native application platform",categories:["cloud"],description:"A 3D medical imaging workflow for secure uploads, DICOM storage, authenticated viewing and API-driven image retrieval.",tags:["AWS HealthImaging","S3","Cognito","OHIF","DICOM"],nodes:[["▧","DICOM","Upload"],["aws:s3","S3","Storage"],["aws:healthimaging","HealthImaging","ImageSets"],["◎","OHIF","Viewer"]],metric:"Secure imaging workflow",detail:"Built a 3D imaging pipeline on AWS for a medtech customer.",points:["S3 pre-signed uploads and AWS HealthImaging storage for DICOM studies.","OHIF viewer with Cognito authentication.","ImageSet upload and retrieval APIs for application integration."]},
{title:"Production Odoo ERP",type:"Cloud platform & DevOps",categories:["cloud","platform"],description:"Secure, highly available ERP infrastructure on AWS with automated delivery, managed databases and persistent shared storage.",tags:["ECS Fargate","Aurora","EFS","Jenkins","Terraform"],nodes:[["aws:elb","Application Load Balancer","ALB"],["aws:ecs","ECS","Odoo"],["aws:aurora","Aurora","Database"],["aws:efs","EFS","Storage"]],branchAfter:1,metric:"~40% fewer deployment errors",detail:"Architected cloud-native infrastructure and automated CI/CD for production ERP workloads.",points:["AWS Application Load Balancer routes application traffic to Odoo on ECS Fargate in a private VPC; Aurora PostgreSQL, EFS, Secrets Manager, ACM and Route 53 support the deployment.","Jenkins pipelines and automated provisioning with Terraform and Ansible.","At Loyal IT Solutions, deployment errors fell by approximately 40%, and infrastructure cost fell by approximately 20% across optimization work."]}];

const stacks=[
 [
  "AWS compute & containers",
  [
   [
    "aws",
    "AWS"
   ],
   [
    "aws:ec2",
    "Amazon EC2"
   ],
   [
    "aws:eks",
    "Amazon EKS"
   ],
   [
    "aws:ecs",
    "Amazon ECS"
   ],
   [
    "aws:lambda",
    "AWS Lambda"
   ],
   [
    "aws:ecr",
    "Amazon ECR"
   ]
  ]
 ],
 [
  "AWS AI & data",
  [
   [
    "aws:bedrock",
    "Amazon Bedrock"
   ],
   [
    "aws:agentcore",
    "Bedrock AgentCore"
   ],
   [
    "aws:sagemaker",
    "Amazon SageMaker AI"
   ],
   [
    "aws:s3",
    "Amazon S3"
   ],
   [
    "aws:rds",
    "Amazon RDS"
   ],
   [
    "aws:aurora",
    "Amazon Aurora"
   ],
   [
    "aws:elasticache",
    "Amazon ElastiCache"
   ]
  ]
 ],
 [
  "AWS networking & security",
  [
   [
    "aws:vpc",
    "Amazon VPC"
   ],
   [
    "aws:elb",
    "Elastic Load Balancing"
   ],
   [
    "aws:route53",
    "Amazon Route 53"
   ],
   [
    "aws:cloudfront",
    "Amazon CloudFront"
   ],
   [
    "aws:iam",
    "AWS IAM"
   ],
   [
    "aws:secretsmanager",
    "AWS Secrets Manager"
   ],
   [
    "aws:kms",
    "AWS KMS"
   ],
   [
    "aws:guardduty",
    "Amazon GuardDuty"
   ],
   [
    "aws:securityhub",
    "AWS Security Hub"
   ],
   [
    "aws:acm",
    "AWS Certificate Manager"
   ],
   [
    "aws:waf",
    "AWS WAF"
   ]
  ]
 ],
 [
  "Governance & automation",
  [
   [
    "aws:controltower",
    "AWS Control Tower"
   ],
   [
    "aws:organizations",
    "AWS Organizations"
   ],
   [
    "aws:account",
    "Multi-account governance"
   ],
   [
    "aws:organizations",
    "Service control policies (SCPs)"
   ],
   [
    "aws:config",
    "AWS Config"
   ],
   [
    "aws:cloudtrail",
    "AWS CloudTrail"
   ],
   [
    "aws:cloudformation",
    "AWS CloudFormation"
   ],
   [
    "terraform",
    "Terraform"
   ],
   [
    "ansible",
    "Ansible"
   ],
   [
    "aws:ssm",
    "AWS Systems Manager"
   ]
  ]
 ],
 [
  "Kubernetes & GitOps",
  [
   [
    "kubernetes",
    "Kubernetes"
   ],
   [
    "istio",
    "Istio"
   ],
   [
    "argocd",
    "Argo CD"
   ],
   [
    "helm",
    "Helm"
   ],
   [
    "karpenter",
    "Karpenter"
   ],
   [
    "keda",
    "KEDA"
   ],
   [
    "envoygateway",
    "Envoy Gateway"
   ],
   [
    "kyverno",
    "Kyverno"
   ]
  ]
 ],
 [
  "CI/CD & programming",
  [
   [
    "jenkins",
    "Jenkins"
   ],
   [
    "githubactions",
    "GitHub Actions"
   ],
   [
    "git",
    "Git"
   ],
   [
    "docker",
    "Docker"
   ],
   [
    "azuredevops",
    "Azure Pipelines"
   ],
   [
    "linux",
    "Linux"
   ],
   [
    "python",
    "Python"
   ],
   [
    "bash",
    "Bash"
   ]
  ]
 ],
 [
  "Observability",
  [
   [
    "prometheus",
    "Prometheus"
   ],
   [
    "grafana",
    "Grafana"
   ],
   [
    "loki",
    "Grafana Loki"
   ],
   [
    "opentelemetry",
    "OpenTelemetry"
   ],
   [
    "aws:cloudwatch",
    "Amazon CloudWatch"
   ]
  ]
 ],
 [
  "Data & distributed systems",
  [
   [
    "postgresql",
    "PostgreSQL"
   ],
   [
    "redis",
    "Redis"
   ],
   [
    "nats",
    "NATS"
   ],
   [
    "aws:ebs",
    "Amazon EBS"
   ],
   [
    "aws:efs",
    "Amazon EFS"
   ],
   [
    "aws:dms",
    "AWS DMS"
   ],
   [
    "dvc",
    "DVC"
   ],
   [
    "kserve",
    "KServe"
   ]
  ]
 ]
];
const certGroups={
 "aws": {
  "name": "Amazon Web Services",
  "description": "AWS Certified",
  "items": [
   {
    "title": "AWS Certified Solutions Architect – Professional",
    "path": "assets/badges/aws-certified-solutions-architect-professional.png",
    "source": "https://www.credly.com/badges/95269d91-75a7-40f4-9676-2c7e66037ee0",
    "level": "Professional"
   },
   {
    "title": "AWS Certified DevOps Engineer – Professional",
    "path": "assets/badges/aws-certified-devops-engineer-professional.png",
    "source": "https://www.credly.com/badges/66220768-0320-4302-a6eb-d697f5f2d00c",
    "level": "Professional"
   },
   {
    "title": "AWS Certified Generative AI Developer - Professional",
    "path": "assets/badges/aws-certified-generative-ai-developer-professional.png",
    "source": "https://www.credly.com/badges/a58eb4fd-5f4e-4400-a3d3-d1adbde6b820",
    "level": "Professional"
   },
   {
    "title": "AWS Certified Advanced Networking – Specialty",
    "path": "assets/badges/aws-certified-advanced-networking-specialty.png",
    "source": "https://www.credly.com/badges/a6c29f51-84d3-49d6-add2-d34a642327f8",
    "level": "Specialty"
   },
   {
    "title": "AWS Certified Security – Specialty",
    "path": "assets/badges/aws-certified-security-specialty.png",
    "source": "https://www.credly.com/badges/a6a092a5-6a4d-4104-a29e-c1fcdbe2001c",
    "level": "Specialty"
   },
   {
    "title": "AWS Certified Solutions Architect – Associate",
    "path": "assets/badges/aws-certified-solutions-architect-associate.png",
    "source": "https://www.credly.com/badges/b91d73b1-16e2-4cfc-8594-6a075bacff3f",
    "level": "Associate"
   },
   {
    "title": "AWS Certified Developer – Associate",
    "path": "assets/badges/aws-certified-developer-associate.png",
    "source": "https://www.credly.com/badges/0c651c15-72ac-47c0-9366-ac421f789ce5",
    "level": "Associate"
   },
   {
    "title": "AWS Certified CloudOps Engineer – Associate",
    "path": "assets/badges/aws-certified-cloudops-engineer-associate.png",
    "source": "https://www.credly.com/badges/0abf9977-0a80-4c9c-91bf-64fedb2508ba",
    "level": "Associate"
   },
   {
    "title": "AWS Certified Data Engineer – Associate",
    "path": "assets/badges/aws-certified-data-engineer-associate.png",
    "source": "https://www.credly.com/badges/cb4ad041-1f52-40fa-a138-9379f08a0fd7",
    "level": "Associate"
   },
   {
    "title": "AWS Certified Machine Learning Engineer – Associate",
    "path": "assets/badges/aws-certified-machine-learning-engineer-associate.png",
    "source": "https://www.credly.com/badges/242625f3-3a24-464d-a55e-eceaa989132d",
    "level": "Associate"
   },
   {
    "title": "AWS Certified AI Practitioner",
    "path": "assets/badges/aws-certified-ai-practitioner.png",
    "source": "https://www.credly.com/badges/02f8d8c7-5ba6-4446-bdc8-d35700675447",
    "level": "Foundational"
   },
   {
    "title": "AWS Certified Cloud Practitioner",
    "path": "assets/badges/aws-certified-cloud-practitioner.png",
    "source": "https://www.credly.com/badges/df1a79cd-1cb2-4e06-9293-f2378635c53e",
    "level": "Foundational"
   }
  ]
 },
 "cncf": {
  "name": "Cloud Native Computing Foundation",
  "description": "Kubernetes & Cloud Native",
  "items": [
   {
    "title": "CKA: Certified Kubernetes Administrator",
    "path": "assets/badges/cka-certified-kubernetes-administrator.png",
    "source": "https://www.credly.com/org/the-linux-foundation/badge/cka-certified-kubernetes-administrator",
    "level": "Administrator"
   },
   {
    "title": "CKAD: Certified Kubernetes Application Developer",
    "path": "assets/badges/ckad-certified-kubernetes-application-developer.png",
    "source": "https://www.credly.com/org/the-linux-foundation/badge/ckad-certified-kubernetes-application-developer",
    "level": "Application Developer"
   },
   {
    "title": "CKS: Certified Kubernetes Security Specialist",
    "path": "assets/badges/cks-certified-kubernetes-security-specialist.png",
    "source": "https://www.credly.com/org/the-linux-foundation/badge/cks-certified-kubernetes-security-specialist",
    "level": "Security Specialist",
    "blendBackground": true
   },
   {
    "title": "KCNA: Kubernetes and Cloud Native Associate",
    "path": "assets/badges/kcna-kubernetes-and-cloud-native-associate.png",
    "source": "https://www.credly.com/org/the-linux-foundation/badge/kcna-kubernetes-and-cloud-native-associate",
    "level": "Associate",
    "blendBackground": true
   },
   {
    "title": "KCSA: Kubernetes and Cloud Native Security Associate",
    "path": "assets/badges/kcsa-kubernetes-and-cloud-native-security-associate.png",
    "source": "https://www.credly.com/org/the-linux-foundation/badge/kcsa-kubernetes-and-cloud-native-security-associate",
    "level": "Security Associate"
   }
  ]
 },
 "claude": {
  "name": "Anthropic",
  "description": "Claude Certified",
  "items": [
   {
    "title": "Claude Certified Architect - Professional",
    "path": "assets/badges/claude-certified-architect-professional.png",
    "source": "https://www.credly.com/badges/d0d094fe-a08a-4dc8-839a-1d48659648b5",
    "level": "Professional"
   },
   {
    "title": "Claude Certified Architect - Foundations",
    "path": "assets/badges/claude-certified-architect-foundations.png",
    "source": "https://www.credly.com/badges/c787f1a2-090e-41ad-a778-3093d8997444",
    "level": "Foundations"
   },
   {
    "title": "Claude Certified Developer - Foundations",
    "path": "assets/badges/claude-certified-developer-foundations.png",
    "source": "https://www.credly.com/badges/db59feda-7edd-4284-96dd-1d0309c48fb4",
    "level": "Foundations"
   },
   {
    "title": "Claude Certified Associate - Foundations",
    "path": "assets/badges/claude-certified-associate-foundations.png",
    "source": "https://www.credly.com/badges/2531c771-06fe-46c6-90d9-23262010a8c9",
    "level": "Foundations"
   }
  ]
 }
};
const stage=$("#artStage"),canvas=$("#topology"),ctx=canvas.getContext("2d"),orbitLabel=$("#orbitLabel"),motionToggle=$("#motionToggle");
let paused=matchMedia("(prefers-reduced-motion: reduce)").matches,hovering=false,focused=false,elapsed=0,lastTime=0,sz=0,dpr=1,artVisible=true;
const tracks=[
 {keys:["aws","kubernetes","terraform","argocd","istio","karpenter","keda","ansible","jenkins","git","kyverno","envoygateway"],rx:.432,ry:.432,angle:-.48,speed:.00017,offset:-1.3,small:false},
 {keys:["llmd","opentelemetry","loki","grafana","prometheus","docker","helm","githubactions","nats"],rx:.302,ry:.302,angle:.83,speed:-.00024,offset:.6,small:true}
];
for(const track of tracks){track.nodes=track.keys.map(key=>{const node=document.createElement("div");node.className="orbital-node"+(track.small?" small":"");node.tabIndex=0;node.dataset.key=key;node.setAttribute("aria-label",names[key]);node.innerHTML=brandIcon(key)+'<span class="orb-tooltip">'+names[key]+'</span>';node.addEventListener("mouseenter",()=>{hovering=true;orbitLabel.textContent=names[key].toUpperCase()});node.addEventListener("mouseleave",()=>{hovering=false;orbitLabel.textContent="AWS · KUBERNETES · AI INFRA"});node.addEventListener("focus",()=>{focused=true;orbitLabel.textContent=names[key].toUpperCase()});node.addEventListener("blur",()=>{focused=false;orbitLabel.textContent="AWS · KUBERNETES · AI INFRA"});$("#orbitIcons").append(node);return node})}
function updateMotion(){document.body.classList.toggle("pause-motion",paused);$("#motionIcon").textContent=paused?"▶":"Ⅱ";motionToggle.setAttribute("aria-label",paused?"Resume animation":"Pause animation");motionToggle.title=motionToggle.getAttribute("aria-label")}
motionToggle.addEventListener("click",()=>{paused=!paused;updateMotion()});updateMotion();
function resize(){const r=stage.getBoundingClientRect();sz=Math.round(Math.min(r.width,r.height));dpr=Math.min(devicePixelRatio||1,2);canvas.width=sz*dpr;canvas.height=sz*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
new ResizeObserver(resize).observe(stage);new IntersectionObserver(e=>{artVisible=e[0].isIntersecting},{threshold:0}).observe(stage);
function point(t,rx,ry,angle){const x=Math.cos(t)*rx*sz,y=Math.sin(t)*ry*sz;return [sz/2+x*Math.cos(angle)-y*Math.sin(angle),sz/2+x*Math.sin(angle)+y*Math.cos(angle)]}
const drawLine=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
const globePalettes={light:{axis:"#7892b344",ring:"#466d9237",tick:"#52769c80",smallTick:"#8ca0b366",outer:"#315e8fb5",inner:"#688eae99",center:"#f7f5ef",mid:"#e8edf2",edge:"#b9cbdc",stroke:"#2a5987",meshFront:"#335f8aa8",meshBack:"#305b8c29",dot:"#9a7229"},dark:{axis:"#7399bc35",ring:"#8eacc543",tick:"#a0b8d288",smallTick:"#7498ba55",outer:"#a7c6eab0",inner:"#d8af6c85",center:"#253d59",mid:"#192d45",edge:"#101e30",stroke:"#7ea9d6",meshFront:"#9cc4e6a0",meshBack:"#6688a735",dot:"#e2b96d"}};
function draw(){if(!sz)return;const center=sz/2,R=sz*.226,colors=globePalettes[document.documentElement.dataset.theme]||globePalettes.light;
 ctx.clearRect(0,0,sz,sz);
 ctx.lineWidth=.75;ctx.strokeStyle=colors.axis;ctx.setLineDash([3,5]);drawLine(center,sz*.03,center,sz*.97);drawLine(sz*.03,center,sz*.97,center);ctx.setLineDash([]);
 // Calibrated circular guides and elliptical paths.
 ctx.strokeStyle=colors.ring;ctx.beginPath();ctx.arc(center,center,sz*.446,0,Math.PI*2);ctx.stroke();
 for(let k=0;k<48;k++){const a=k*Math.PI/24,ra=sz*.444,rb=ra+(k%6===0?7:3);ctx.strokeStyle=k%6===0?colors.tick:colors.smallTick;drawLine(center+Math.cos(a)*ra,center+Math.sin(a)*ra,center+Math.cos(a)*rb,center+Math.sin(a)*rb)}
 for(const [n,t] of tracks.entries()){ctx.strokeStyle=n===0?colors.outer:colors.inner;ctx.lineWidth=n===0?1.4:1.1;ctx.setLineDash(n===0?[]:[5,5]);ctx.beginPath();ctx.ellipse(center,center,t.rx*sz,t.ry*sz,t.angle,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])}
 // A rotating orthographic wireframe globe.
 const gradient=ctx.createRadialGradient(center-R*.35,center-R*.42,R*.01,center,center,R);
 gradient.addColorStop(0,colors.center);gradient.addColorStop(.65,colors.mid);gradient.addColorStop(1,colors.edge);
 ctx.fillStyle=gradient;ctx.strokeStyle=colors.stroke;ctx.lineWidth=1.4;
 ctx.beginPath();ctx.arc(center,center,R,0,Math.PI*2);ctx.fill();ctx.stroke();
 const rot=elapsed*.00017,tilt=.31;
 function project(lat,lon){let x=Math.cos(lat)*Math.sin(lon+rot),y=Math.sin(lat),z=Math.cos(lat)*Math.cos(lon+rot);let y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);return [center+x*R,center-y2*R,z2]}
 function meshLine(fn,steps){let last=fn(0);for(let i=1;i<=steps;i++){const next=fn(i/steps);ctx.strokeStyle=(last[2]+next[2])>0?colors.meshFront:colors.meshBack;ctx.lineWidth=(last[2]+next[2])>0?.85:.6;drawLine(last[0],last[1],next[0],next[1]);last=next}}
 for(let lat=-75;lat<=75;lat+=15){const a=lat*Math.PI/180;meshLine(t=>project(a,t*Math.PI*2),72)}
 for(let lon=0;lon<360;lon+=20){const l=lon*Math.PI/180;meshLine(t=>project((t-.5)*Math.PI,l),36)}
 // Fine plotting dots, plus subtle coordinate marks.
 for(let i=0;i<32;i++){const p=project(((i*29%150)-75)*Math.PI/180,((i*73)%360)*Math.PI/180);if(p[2]>.4){ctx.fillStyle=colors.dot;ctx.beginPath();ctx.arc(p[0],p[1],1.55,0,Math.PI*2);ctx.fill()}}
 ctx.fillStyle=colors.dot;for(const [x,y] of [[.15,.18],[.84,.16],[.16,.83],[.84,.83]]){ctx.fillRect(sz*x-3,sz*y-3,6,6)}
 for(const t of tracks){for(let i=0;i<t.nodes.length;i++){const a=t.offset+i*Math.PI*2/t.nodes.length+elapsed*t.speed;const [x,y]=point(a,t.rx,t.ry,t.angle);const depth=(Math.sin(a)+1)/2;const scale=.86+depth*.17;const node=t.nodes[i];node.style.transform="translate("+x.toFixed(2)+"px,"+y.toFixed(2)+"px) scale("+scale.toFixed(2)+")";node.style.zIndex=String(10+Math.round(depth*10)+(t.small?0:20))}}
}
function animate(t){if(!lastTime)lastTime=t;const delta=Math.min(48,t-lastTime);lastTime=t;if(artVisible&&!paused&&!hovering&&!focused)elapsed+=delta;if(sz&&artVisible&&(!paused||!canvas.dataset.drawn)){draw();canvas.dataset.drawn="yes"}requestAnimationFrame(animate)}
requestAnimationFrame(animate);
function tagsHTML(tags){return '<div class="techs">'+tags.map(x=>'<span>'+x+'</span>').join("")+'</div>'}
function diagramNode(n){return '<div class="diagram-node">'+brandIcon(n[0],"diagram-mark")+'<div>'+n[1]+'<small>'+n[2]+'</small></div></div>'}
function diagramHTML(project){const branch=project.branchAfter;const nodes=branch===undefined?project.nodes:project.nodes.slice(0,branch+1);let body=nodes.map((n,i)=>'<div class="diagram-row">'+diagramNode(n)+'</div>'+(i<nodes.length-1?'<span class="vertical-wire"></span>':'')).join("");if(branch!==undefined)body+='<div class="diagram-fork" aria-hidden="true"><i></i><span></span><b></b></div><div class="diagram-row diagram-branch">'+project.nodes.slice(branch+1).map(diagramNode).join("")+'</div>';return '<div><div class="diagram"><div class="diagram-header">Conceptual architecture</div>'+body+'</div><p class="diagram-note">Simplified illustration · Client-specific details omitted.</p></div>'}
const list=$("#projectList");
projects.forEach((p,i)=>{
 const el=document.createElement("article");el.className="work-item"+(i===0?" open":"");el.dataset.categories=p.categories.join(" ");
 el.innerHTML='<button class="project-toggle" aria-expanded="'+(i===0)+'" aria-controls="project-panel-'+i+'"><div><div class="project-type">'+p.type+'</div><h3>'+p.title+'</h3></div><span class="project-metric">'+p.metric+'</span><span class="plus" aria-hidden="true">+</span></button><div class="project-panel" id="project-panel-'+i+'" '+(i===0?"":"inert")+'><div class="project-panel-inner"><div class="project-details"><div><p>'+p.description+'</p><ul>'+p.points.map(x=>"<li>"+x+"</li>").join("")+'</ul>'+tagsHTML(p.tags)+'</div>'+diagramHTML(p)+'</div></div></div>';
 const btn=el.querySelector(".project-toggle");btn.addEventListener("click",()=>{const opened=el.classList.contains("open");$$(".work-item").forEach(closeProject);if(!opened)openProject(el)});list.append(el);
});
function openProject(el){el.classList.add("open");el.querySelector(".project-toggle").setAttribute("aria-expanded","true");el.querySelector(".project-panel").inert=false}
function closeProject(el){el.classList.remove("open");el.querySelector(".project-toggle").setAttribute("aria-expanded","false");el.querySelector(".project-panel").inert=true}
$$(".work-filter button").forEach(b=>{b.setAttribute("aria-pressed",b.classList.contains("active"));b.addEventListener("click",()=>{$$(".work-filter button").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",x===b)});let visible=[];$$(".work-item").forEach(el=>{closeProject(el);el.hidden=b.dataset.filter!=="all"&&!el.dataset.categories.split(" ").includes(b.dataset.filter);if(!el.hidden)visible.push(el)});$("#projectCount").textContent=visible.length+" project"+(visible.length===1?"":"s");if(visible.length)openProject(visible[0])})});
$("#stackList").innerHTML=stacks.map(([title,tech])=>'<div class="stack-row"><h3>'+title+'</h3><div class="stack-items">'+tech.map(([key,name])=>'<span class="stack-tech">'+brandIcon(key,"text-icon")+'<span>'+name+'</span></span>').join("")+'</div></div>').join("");
let badgeObserver;
function renderCert(key){
 if(badgeObserver)badgeObserver.disconnect();
 const selected=key==="all"?Object.entries(certGroups):[[key,certGroups[key]]];
 $("#certContent").innerHTML=selected.map(([provider,g])=>'<section class="badge-provider" aria-label="'+g.name+'"><div class="badge-heading"><h3>'+g.name+'</h3><span>'+g.items.length+' credentials</span></div><div class="badge-grid">'+g.items.map((item,i)=>'<a class="badge-item'+(item.blendBackground?" badge-blend":"")+'" href="'+item.source+'" target="_blank" rel="noopener noreferrer" aria-label="'+(provider==="cncf"?"View issuer details for ":"View personal Credly credential for ")+item.title.replace(/"/g,"&quot;")+'" style="--pop-delay:'+((i%6)*55)+'ms"><div class="badge-image"><img src="'+item.path+'" alt="'+item.title.replace(/"/g,"&quot;")+' badge" loading="lazy" decoding="async"></div><div class="badge-title">'+item.title+'</div><div class="badge-level">'+item.level+'</div></a>').join("")+'</div></section>').join("");
 const cards=$$(".badge-item");
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){cards.forEach(el=>el.classList.add("badge-in"));return}
 badgeObserver=new IntersectionObserver(entries=>entries.forEach(e=>{const card=e.target;if(e.isIntersecting){card.classList.add("badge-in")}else if(e.intersectionRatio===0){card.classList.remove("badge-in")}}),{threshold:[0,.14],rootMargin:"0px 0px -2% 0px"});
 cards.forEach(card=>{card.classList.add("badge-animate");badgeObserver.observe(card)});
}
renderCert("all");$$(".cert-tab").forEach(b=>b.addEventListener("click",()=>{$$(".cert-tab").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-selected",x===b)});renderCert(b.dataset.cert)}));
const nav=$("#nav"),menu=$("#menuToggle");menu.addEventListener("click",()=>{let open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open);menu.textContent=open?"Close":"Menu"});$$("#nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="Menu"}));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$("#nav a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}}),{rootMargin:"-20% 0px -55% 0px"});$$("main section").forEach(s=>sectionObserver.observe(s));
// Independent, staggered viewport motion: headings are masked line-by-line;
// supporting content appears in smaller units rather than fading entire sections.
function prepareMotion(){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 $$(".reveal").forEach(el=>el.classList.remove("reveal"));
 const headings=$$("main section h2");
 for(const h of headings){
  const lines=[[]];for(const n of [...h.childNodes]){if(n.nodeName==="BR")lines.push([]);else lines[lines.length-1].push(n)}
  h.replaceChildren();h.classList.add("motion-heading");
  lines.forEach((line,i)=>{const mask=document.createElement("span"),inner=document.createElement("span");mask.className="headline-mask";inner.className="headline-inner";inner.style.setProperty("--line-delay",`${i*130}ms`);line.forEach(n=>inner.append(n));mask.append(inner);h.append(mask)});
 }
 const selectors=".section-tag,.section-heading>p,.about-copy>p,.profile-portrait,.awstronaut-recognition,.about-facts>div,.work-toolbar,.project-toggle,.experience-row>.period,.experience-row>div:nth-child(2),.stack-row,.explore-note,.cert-tabs,.badge-source-note,.contact-layout p,.contact-links>a";
 const units=$$(selectors);for(const unit of units){unit.classList.add("motion-enter");if(unit.matches(".about-facts>div,.contact-links>a")){unit.style.setProperty("--enter-delay",`${[...unit.parentElement.children].indexOf(unit)*75}ms`)}else if(unit.matches(".section-heading>p,.about-copy>p,.awstronaut-recognition")){unit.style.setProperty("--enter-delay","100ms")}}
 let headingObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("motion-visible")}else if(entry.intersectionRatio===0){entry.target.classList.remove("motion-visible")}}},{threshold:[0,.1],rootMargin:"0px 0px -7% 0px"});
 let unitObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("motion-visible");unitObserver.unobserve(entry.target)}}},{threshold:.06,rootMargin:"0px 0px -4% 0px"});
 for(const h of headings)headingObserver.observe(h);for(const unit of units)unitObserver.observe(unit);
 // Make navigation and keyboard focus reliably reveal content; accessibility
 // preferences and the existing pause control disable all entrance motion.
 document.addEventListener("focusin",e=>{const item=e.target.closest(".motion-enter");if(item)item.classList.add("motion-visible")});
 let ticking=false;const progress=$("#scrollProgress");function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,scrollY/max)):0})`;ticking=false}
 function onScroll(){if(!ticking){requestAnimationFrame(updateProgress);ticking=true}}
 addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll,{passive:true});updateProgress();
 document.body.classList.add("js-ready");
}
prepareMotion();$("#year").textContent=new Date().getFullYear();

// Theme follows the device on first visit, persists an explicit choice, and
// updates the canvas even when the globe is paused.
const themeMode=matchMedia("(prefers-color-scheme: dark)"),themeToggle=$("#themeToggle");
function savedTheme(){try{return localStorage.getItem("vignesh-theme")}catch{return null}}
function applyTheme(theme,persist=false){const dark=theme==="dark";document.documentElement.dataset.theme=dark?"dark":"light";themeToggle.setAttribute("aria-pressed",String(dark));themeToggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");themeToggle.title=themeToggle.getAttribute("aria-label");$("#themeToggleText").textContent=dark?"Light":"Dark";document.querySelector('meta[name="theme-color"]').content=dark?"#111d2c":"#f7f5ef";if(persist){try{localStorage.setItem("vignesh-theme",dark?"dark":"light")}catch{}}draw()}
applyTheme(document.documentElement.dataset.theme||"light");themeToggle.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true));themeMode.addEventListener("change",e=>{if(!savedTheme())applyTheme(e.matches?"dark":"light")});
