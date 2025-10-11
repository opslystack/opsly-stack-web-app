import { useState } from 'react';
import { Search, ChevronRight, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { CodeBlock } from '@/components/CodeBlock';
import { ScrollArea } from '@/components/ui/scroll-area';

const docSections = [
  {
    title: 'Getting Started',
    items: [
      { id: 'intro', label: 'Introduction' },
      { id: 'quickstart', label: 'Quickstart' },
      { id: 'cli', label: 'CLI Reference' },
      { id: 'ui-guide', label: 'UI Guide' },
    ],
  },
  {
    title: 'Cloud Providers (IaaS/PaaS)',
    subsections: [
      {
        title: 'AWS',
        items: [
          { id: 'aws-vpc', label: 'VPC' },
          { id: 'aws-ec2', label: 'EC2' },
          { id: 'aws-rds', label: 'RDS' },
          { id: 'aws-s3', label: 'S3' },
          { id: 'aws-lambda', label: 'Lambda' },
          { id: 'aws-eks', label: 'EKS' },
          { id: 'aws-iam', label: 'IAM' },
          { id: 'aws-route53', label: 'Route53' },
        ],
      },
      {
        title: 'Google Cloud',
        items: [
          { id: 'gcp-compute', label: 'Compute Engine' },
          { id: 'gcp-sql', label: 'Cloud SQL' },
          { id: 'gcp-gke', label: 'GKE' },
          { id: 'gcp-iam', label: 'IAM' },
          { id: 'gcp-vpc', label: 'VPC' },
          { id: 'gcp-storage', label: 'Cloud Storage' },
        ],
      },
      {
        title: 'Azure',
        items: [
          { id: 'azure-vm', label: 'Virtual Machines' },
          { id: 'azure-storage', label: 'Storage' },
          { id: 'azure-sql', label: 'SQL Database' },
          { id: 'azure-aks', label: 'AKS' },
          { id: 'azure-vnet', label: 'Virtual Network' },
          { id: 'azure-functions', label: 'Functions' },
          { id: 'azure-identity', label: 'Identity' },
        ],
      },
      {
        title: 'DigitalOcean',
        items: [
          { id: 'do-droplets', label: 'Droplets' },
          { id: 'do-spaces', label: 'Spaces' },
          { id: 'do-db', label: 'Managed Databases' },
          { id: 'do-k8s', label: 'Kubernetes' },
        ],
      },
      {
        title: 'Linode / Akamai',
        items: [
          { id: 'linode-compute', label: 'Compute' },
          { id: 'linode-storage', label: 'Object Storage' },
          { id: 'linode-dns', label: 'DNS' },
          { id: 'linode-vpc', label: 'VPC' },
        ],
      },
      {
        title: 'Vultr',
        items: [
          { id: 'vultr-vm', label: 'Virtual Machines' },
          { id: 'vultr-lb', label: 'Load Balancer' },
          { id: 'vultr-dns', label: 'DNS' },
          { id: 'vultr-k8s', label: 'Kubernetes' },
        ],
      },
      {
        title: 'IBM Cloud',
        items: [
          { id: 'ibm-vpc', label: 'VPC' },
          { id: 'ibm-vm', label: 'Virtual Machines' },
          { id: 'ibm-db', label: 'DBaaS' },
        ],
      },
      {
        title: 'Oracle Cloud (OCI)',
        items: [
          { id: 'oci-compute', label: 'Compute' },
          { id: 'oci-network', label: 'Networking' },
          { id: 'oci-storage', label: 'Object Storage' },
        ],
      },
      {
        title: 'Cloudflare',
        items: [
          { id: 'cf-dns', label: 'DNS' },
          { id: 'cf-cdn', label: 'CDN' },
          { id: 'cf-waf', label: 'WAF' },
          { id: 'cf-pages', label: 'Pages' },
          { id: 'cf-workers', label: 'Workers' },
        ],
      },
      {
        title: 'Netlify / Vercel',
        items: [
          { id: 'netlify-hosting', label: 'Netlify Hosting' },
          { id: 'vercel-hosting', label: 'Vercel Hosting' },
        ],
      },
    ],
  },
  {
    title: 'Configuration Management',
    items: [
      { id: 'ansible', label: 'Ansible' },
      { id: 'chef', label: 'Chef' },
      { id: 'puppet', label: 'Puppet' },
      { id: 'saltstack', label: 'SaltStack' },
    ],
  },
  {
    title: 'Containers & Orchestration',
    items: [
      { id: 'docker', label: 'Docker' },
      { id: 'docker-compose', label: 'Docker Compose' },
      { id: 'kubernetes', label: 'Kubernetes' },
      { id: 'helm', label: 'Helm' },
      { id: 'ecs', label: 'ECS/EKS/AKS/GKE' },
      { id: 'nomad', label: 'Nomad' },
    ],
  },
  {
    title: 'CI/CD Platforms',
    items: [
      { id: 'github-actions', label: 'GitHub Actions' },
      { id: 'gitlab-ci', label: 'GitLab CI/CD' },
      { id: 'jenkins', label: 'Jenkins' },
      { id: 'circleci', label: 'CircleCI' },
      { id: 'travis', label: 'Travis CI' },
      { id: 'bitbucket', label: 'Bitbucket Pipelines' },
      { id: 'azure-devops', label: 'Azure DevOps' },
    ],
  },
  {
    title: 'Secret Management & IAM',
    items: [
      { id: 'vault', label: 'HashiCorp Vault' },
      { id: 'aws-secrets', label: 'AWS Secrets Manager' },
      { id: 'azure-kv', label: 'Azure Key Vault' },
      { id: 'gcp-secrets', label: 'GCP Secret Manager' },
      { id: 'sops', label: 'SOPS / Sealed Secrets' },
    ],
  },
  {
    title: 'Observability & Monitoring',
    items: [
      { id: 'prometheus', label: 'Prometheus + Grafana' },
      { id: 'datadog', label: 'Datadog' },
      { id: 'newrelic', label: 'New Relic' },
      { id: 'cloudwatch', label: 'AWS CloudWatch' },
      { id: 'elk', label: 'ELK Stack' },
      { id: 'sentry', label: 'Sentry' },
      { id: 'opentelemetry', label: 'OpenTelemetry' },
    ],
  },
  {
    title: 'Networking & Security',
    items: [
      { id: 'cloudflare-net', label: 'Cloudflare CDN/WAF' },
      { id: 'traefik', label: 'Traefik' },
      { id: 'nginx', label: 'NGINX' },
      { id: 'letsencrypt', label: "Let's Encrypt" },
      { id: 'cert-manager', label: 'Cert-Manager' },
      { id: 'aws-waf', label: 'AWS WAF / Security Groups' },
    ],
  },
  {
    title: 'Databases & Storage',
    items: [
      { id: 'aws-rds-db', label: 'AWS RDS' },
      { id: 'gcp-sql-db', label: 'GCP Cloud SQL' },
      { id: 'azure-sql-db', label: 'Azure SQL' },
      { id: 'mongodb', label: 'MongoDB Atlas' },
      { id: 'neon', label: 'Neon / Supabase' },
      { id: 'planetscale', label: 'PlanetScale' },
      { id: 'redis', label: 'Redis / Upstash' },
      { id: 'minio', label: 'MinIO / S3 / GCS' },
    ],
  },
  {
    title: 'Git Repositories',
    items: [
      { id: 'github', label: 'GitHub' },
      { id: 'gitlab', label: 'GitLab' },
      { id: 'bitbucket-git', label: 'Bitbucket' },
    ],
  },
  {
    title: 'Serverless Platforms',
    items: [
      { id: 'aws-lambda-srv', label: 'AWS Lambda' },
      { id: 'gcp-functions', label: 'Google Cloud Functions' },
      { id: 'azure-functions-srv', label: 'Azure Functions' },
      { id: 'vercel-functions', label: 'Vercel / Netlify Functions' },
      { id: 'openfaas', label: 'OpenFaaS' },
    ],
  },
  {
    title: 'Message Queues & Events',
    items: [
      { id: 'kafka', label: 'Kafka' },
      { id: 'rabbitmq', label: 'RabbitMQ' },
      { id: 'sqs', label: 'AWS SQS' },
      { id: 'pubsub', label: 'GCP Pub/Sub' },
      { id: 'nats', label: 'NATS' },
    ],
  },
  {
    title: 'IaC Tools & Backends',
    items: [
      { id: 'terraform', label: 'Terraform' },
      { id: 'pulumi', label: 'Pulumi' },
      { id: 'terragrunt', label: 'Terragrunt' },
      { id: 'packer', label: 'Packer' },
    ],
  },
  {
    title: 'Support',
    items: [
      { id: 'support-contact', label: 'Contact Support' },
      { id: 'support-faq', label: 'FAQ' },
      { id: 'support-troubleshooting', label: 'Troubleshooting' },
    ],
  },
];

const docContent: Record<string, { title: string; description: string; sections: Array<{ title: string; content: string; code?: string; language?: string }> }> = {
  quickstart: {
    title: 'Quickstart Guide',
    description: 'Get started with Opsly in just a few minutes',
    sections: [
      {
        title: 'Installation',
        content: 'Install Opsly using pip. Python 3.8 or higher is required.',
        code: 'pip install opsly',
        language: 'bash'
      },
      {
        title: 'Your First Project',
        content: 'Create a new infrastructure project and deploy your first resources.',
        code: `# Initialize a new project
opsly init my-infrastructure

# Create your infrastructure
from opsly import Infrastructure

app = Infrastructure("my-app")
vpc = app.vpc(name="main-vpc", cidr="10.0.0.0/16")
app.ec2_instance(name="web", instance_type="t3.micro", vpc=vpc)

# Deploy
app.deploy()`,
        language: 'python'
      }
    ]
  },
  'aws-ec2': {
    title: 'AWS EC2',
    description: 'Launch and manage EC2 instances',
    sections: [
      {
        title: 'Create EC2 Instance',
        content: 'Launch a new EC2 instance with custom configuration.',
        code: `from opsly.aws import AWS

aws = AWS(region="us-east-1")

# Create VPC first
vpc = aws.vpc(
    name="my-vpc",
    cidr="10.0.0.0/16"
)

# Create subnet
subnet = aws.subnet(
    name="public-subnet",
    vpc=vpc,
    cidr="10.0.1.0/24",
    availability_zone="us-east-1a"
)

# Launch EC2 instance
instance = aws.ec2_instance(
    name="web-server",
    instance_type="t3.micro",
    ami="ami-0c55b159cbfafe1f0",
    subnet=subnet,
    key_name="my-key",
    tags={"Environment": "Production"}
)`,
        language: 'python'
      },
      {
        title: 'Auto Scaling Group',
        content: 'Configure auto-scaling for your EC2 instances.',
        code: `# Create launch template
template = aws.launch_template(
    name="web-template",
    instance_type="t3.micro",
    ami="ami-0c55b159cbfafe1f0"
)

# Create auto-scaling group
asg = aws.auto_scaling_group(
    name="web-asg",
    launch_template=template,
    min_size=2,
    max_size=10,
    desired_capacity=3,
    vpc_zones=[subnet]
)`,
        language: 'python'
      }
    ]
  },
  'aws-rds': {
    title: 'AWS RDS',
    description: 'Manage relational databases with AWS RDS',
    sections: [
      {
        title: 'Create RDS Instance',
        content: 'Launch a PostgreSQL database instance.',
        code: `db = aws.rds_instance(
    name="app-database",
    engine="postgres",
    engine_version="14.7",
    instance_class="db.t3.micro",
    allocated_storage=20,
    db_name="myapp",
    username="admin",
    password="SecurePassword123!",
    vpc=vpc,
    publicly_accessible=False
)`,
        language: 'python'
      },
      {
        title: 'Create Read Replica',
        content: 'Set up a read replica for better performance.',
        code: `replica = aws.rds_replica(
    name="app-database-replica",
    source_db=db,
    instance_class="db.t3.micro"
)`,
        language: 'python'
      }
    ]
  },
  'aws-s3': {
    title: 'AWS S3',
    description: 'Object storage and static website hosting',
    sections: [
      {
        title: 'Create S3 Bucket',
        content: 'Create a bucket for storing files.',
        code: `bucket = aws.s3_bucket(
    name="my-app-assets",
    versioning=True,
    encryption="AES256"
)

# Configure bucket policy
bucket.policy({
    "Version": "2012-10-17",
    "Statement": [{
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": f"{bucket.arn}/*"
    }]
})`,
        language: 'python'
      }
    ]
  },
  'aws-lambda': {
    title: 'AWS Lambda',
    description: 'Serverless function deployment',
    sections: [
      {
        title: 'Deploy Lambda Function',
        content: 'Create and deploy a serverless function.',
        code: `lambda_fn = aws.lambda_function(
    name="image-processor",
    runtime="python3.11",
    handler="index.handler",
    code="./lambda",
    memory=512,
    timeout=60,
    environment={
        "BUCKET_NAME": bucket.name
    }
)

# Add S3 trigger
lambda_fn.add_s3_trigger(bucket, events=["s3:ObjectCreated:*"])`,
        language: 'python'
      }
    ]
  },
  'gcp-compute': {
    title: 'GCP Compute Engine',
    description: 'Virtual machine instances on Google Cloud',
    sections: [
      {
        title: 'Create VM Instance',
        content: 'Launch a Compute Engine instance.',
        code: `from opsly.gcp import GCP

gcp = GCP(project="my-project", region="us-central1")

instance = gcp.compute_instance(
    name="web-server",
    machine_type="e2-micro",
    zone="us-central1-a",
    image="debian-cloud/debian-11",
    network="default",
    tags=["web", "production"]
)`,
        language: 'python'
      }
    ]
  },
  'docker': {
    title: 'Docker',
    description: 'Containerize and deploy applications',
    sections: [
      {
        title: 'Build and Deploy Container',
        content: 'Create a Docker container from your application.',
        code: `from opsly.docker import Docker

docker = Docker()

# Build image
image = docker.build_image(
    name="myapp",
    tag="v1.0",
    dockerfile="./Dockerfile",
    context="."
)

# Run container
container = docker.run(
    image=image,
    name="myapp-container",
    ports={"80": "8080"},
    environment={
        "NODE_ENV": "production"
    }
)`,
        language: 'python'
      }
    ]
  },
  'kubernetes': {
    title: 'Kubernetes',
    description: 'Deploy and orchestrate containers at scale',
    sections: [
      {
        title: 'Deploy to Kubernetes',
        content: 'Create a deployment with services.',
        code: `from opsly.kubernetes import K8s

k8s = K8s(context="production")

# Create deployment
deployment = k8s.deployment(
    name="web-app",
    replicas=3,
    image="myapp:v1.0",
    ports=[8080],
    env={
        "DATABASE_URL": db.connection_string
    }
)

# Create service
service = k8s.service(
    name="web-app-svc",
    deployment=deployment,
    type="LoadBalancer",
    port=80,
    target_port=8080
)`,
        language: 'python'
      }
    ]
  },
  'github-actions': {
    title: 'GitHub Actions',
    description: 'Automated CI/CD pipelines',
    sections: [
      {
        title: 'Create CI/CD Pipeline',
        content: 'Set up automated deployment workflow.',
        code: `from opsly.cicd import GitHubActions

gh = GitHubActions(repo="myorg/myapp")

pipeline = gh.workflow(
    name="Deploy to Production",
    on=["push"],
    branches=["main"]
)

pipeline.job("build", [
    gh.step.checkout(),
    gh.step.setup_node(version="18"),
    gh.step.run("npm install"),
    gh.step.run("npm run build"),
    gh.step.run("npm test")
])

pipeline.job("deploy", [
    gh.step.deploy_to_aws(
        instance=instance,
        build_dir="./dist"
    )
], needs=["build"])`,
        language: 'python'
      }
    ]
  },
  'ansible': {
    title: 'Ansible',
    description: 'Configuration management and automation',
    sections: [
      {
        title: 'Configure Servers',
        content: 'Use Ansible to configure your infrastructure.',
        code: `from opsly.config import Ansible

ansible = Ansible()

# Create playbook
playbook = ansible.playbook(
    name="web-setup",
    hosts=[instance]
)

# Add tasks
playbook.task(
    name="Install nginx",
    module="apt",
    params={"name": "nginx", "state": "present"}
)

playbook.task(
    name="Start nginx",
    module="service",
    params={"name": "nginx", "state": "started"}
)

# Execute
playbook.run()`,
        language: 'python'
      }
    ]
  }
};

const quickstartCode = `# Install Opsly CLI
pip install opsly

# Initialize a new project
opsly init my-infrastructure

# Create your infrastructure
from opsly import Infrastructure

app = Infrastructure("my-app")
vpc = app.vpc(name="main-vpc", cidr="10.0.0.0/16")
app.ec2_instance(name="web", instance_type="t3.micro", vpc=vpc)

# Deploy
app.deploy()`;

export default function Docs() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['Getting Started']);
  const [selectedDoc, setSelectedDoc] = useState('quickstart');

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search docs..."
                  className="pl-10"
                />
              </div>

              <ScrollArea className="h-[calc(100vh-200px)]">
                <nav className="space-y-2">
                  {docSections.map((section) => (
                    <div key={section.title} className="space-y-1">
                      <button
                        onClick={() => toggleSection(section.title)}
                        className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-md hover:bg-secondary transition-colors"
                      >
                        {section.title}
                        {expandedSections.includes(section.title) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </button>
                      
                      {expandedSections.includes(section.title) && (
                        <div className="ml-2 space-y-1">
                          {section.items?.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => setSelectedDoc(item.id)}
                              className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                                selectedDoc === item.id
                                  ? 'bg-primary text-primary-foreground'
                                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                          
                          {section.subsections?.map((subsection) => (
                            <div key={subsection.title} className="ml-2 space-y-1 mt-2">
                              <div className="px-3 py-1 text-xs font-medium text-muted-foreground">
                                {subsection.title}
                              </div>
                              {subsection.items.map((item) => (
                                <button
                                  key={item.id}
                                  onClick={() => setSelectedDoc(item.id)}
                                  className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                                    selectedDoc === item.id
                                      ? 'bg-primary text-primary-foreground'
                                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                                  }`}
                                >
                                  {item.label}
                                </button>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </ScrollArea>
            </div>
          </aside>

          {/* Main Content */}
          <main className="space-y-8">
            {(() => {
              const content = docContent[selectedDoc];
              
              if (!content) {
                return (
                  <div className="text-center py-12">
                    <h2 className="text-2xl font-semibold mb-2">Documentation Coming Soon</h2>
                    <p className="text-muted-foreground">
                      This section is currently under development.
                    </p>
                  </div>
                );
              }

              return (
                <>
                  <div>
                    <h1 className="text-4xl font-bold mb-4">{content.title}</h1>
                    <p className="text-lg text-muted-foreground">
                      {content.description}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {content.sections.map((section, idx) => (
                      <section key={idx}>
                        <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>
                        <p className="text-muted-foreground mb-4">
                          {section.content}
                        </p>
                        {section.code && (
                          <CodeBlock
                            code={section.code}
                            language={section.language || 'python'}
                            showLineNumbers={section.language !== 'bash'}
                          />
                        )}
                      </section>
                    ))}

                    {selectedDoc === 'quickstart' && (
                      <section>
                        <h2 className="text-2xl font-semibold mb-3">Common Errors & Solutions</h2>
                        <div className="space-y-4">
                          <div className="p-4 border border-destructive/50 rounded-lg bg-destructive/10">
                            <h3 className="font-medium text-destructive mb-2">❌ Authentication Failed</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              Make sure your cloud provider credentials are configured correctly.
                            </p>
                            <CodeBlock
                              code="export AWS_ACCESS_KEY_ID=your_key\nexport AWS_SECRET_ACCESS_KEY=your_secret"
                              language="bash"
                              showLineNumbers={false}
                            />
                          </div>
                          
                          <div className="p-4 border border-green-500/50 rounded-lg bg-green-500/10">
                            <h3 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Resource Already Exists</h3>
                            <p className="text-sm text-muted-foreground">
                              Use the <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">--update</code> flag to update existing resources instead of creating new ones.
                            </p>
                          </div>
                        </div>
                      </section>
                    )}

                    {selectedDoc === 'support-contact' && (
                      <section>
                        <div className="space-y-6">
                          <div className="p-6 border rounded-lg bg-card">
                            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                            <div className="space-y-3 text-muted-foreground">
                              <p>📧 Email: <a href="mailto:support@opsly.dev" className="text-primary hover:underline">support@opsly.dev</a></p>
                              <p>💬 Discord: <a href="#" className="text-primary hover:underline">Join our community</a></p>
                              <p>🐦 Twitter: <a href="#" className="text-primary hover:underline">@opsly_dev</a></p>
                            </div>
                          </div>
                          <div className="p-6 border rounded-lg bg-card">
                            <h3 className="text-xl font-semibold mb-4">Enterprise Support</h3>
                            <p className="text-muted-foreground mb-4">
                              For dedicated support, SLA guarantees, and priority assistance, contact our enterprise team.
                            </p>
                            <a href="mailto:enterprise@opsly.dev" className="text-primary hover:underline font-medium">
                              enterprise@opsly.dev
                            </a>
                          </div>
                        </div>
                      </section>
                    )}

                    {selectedDoc === 'support-faq' && (
                      <section>
                        <div className="space-y-4">
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">What cloud providers does Opsly support?</h3>
                            <p className="text-sm text-muted-foreground">
                              Opsly supports AWS, GCP, Azure, DigitalOcean, Linode, Vultr, IBM Cloud, Oracle Cloud, and more.
                            </p>
                          </div>
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">Can I use Opsly with existing infrastructure?</h3>
                            <p className="text-sm text-muted-foreground">
                              Yes! Opsly can import and manage existing infrastructure resources.
                            </p>
                          </div>
                          <div className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">Is there a free tier?</h3>
                            <p className="text-sm text-muted-foreground">
                              Yes, we offer a free tier for up to 3 projects. Perfect for learning and small projects.
                            </p>
                          </div>
                        </div>
                      </section>
                    )}

                    {selectedDoc === 'support-troubleshooting' && (
                      <section>
                        <div className="space-y-4">
                          <div className="p-4 border border-amber-500/50 rounded-lg bg-amber-500/10">
                            <h3 className="font-medium text-amber-600 dark:text-amber-400 mb-2">⚠️ Deployment Timeout</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              If your deployment times out, try increasing the timeout value or check your cloud provider's service limits.
                            </p>
                            <CodeBlock
                              code="app.deploy(timeout=600)  # 10 minutes"
                              language="python"
                              showLineNumbers={false}
                            />
                          </div>
                          
                          <div className="p-4 border border-destructive/50 rounded-lg bg-destructive/10">
                            <h3 className="font-medium text-destructive mb-2">❌ Permission Denied</h3>
                            <p className="text-sm text-muted-foreground">
                              Make sure your IAM user/service account has the necessary permissions for the resources you're trying to create.
                            </p>
                          </div>

                          <div className="p-4 border border-blue-500/50 rounded-lg bg-blue-500/10">
                            <h3 className="font-medium text-blue-600 dark:text-blue-400 mb-2">ℹ️ State Lock Error</h3>
                            <p className="text-sm text-muted-foreground">
                              If you encounter a state lock error, wait for any running operations to complete or force unlock if needed.
                            </p>
                          </div>
                        </div>
                      </section>
                    )}
                  </div>
                </>
              );
            })()}
          </main>
        </div>
      </div>
    </div>
  );
}
