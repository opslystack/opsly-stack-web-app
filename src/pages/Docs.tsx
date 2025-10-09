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
];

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
            <div>
              <h1 className="text-4xl font-bold mb-4">Quickstart Guide</h1>
              <p className="text-lg text-muted-foreground">
                Get started with Opsly in just a few minutes
              </p>
            </div>

            <div className="space-y-6">
              <section>
                <h2 className="text-2xl font-semibold mb-3">Installation</h2>
                <p className="text-muted-foreground mb-4">
                  Install Opsly using pip. Python 3.8 or higher is required.
                </p>
                <CodeBlock
                  code="pip install opsly"
                  language="bash"
                  showLineNumbers={false}
                />
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-3">Your First Project</h2>
                <p className="text-muted-foreground mb-4">
                  Create a new infrastructure project and deploy your first resources.
                </p>
                <CodeBlock code={quickstartCode} language="python" />
              </section>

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
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
