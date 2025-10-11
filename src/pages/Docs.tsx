import { useState } from 'react';
import { Search, ChevronRight, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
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
    subsections: [
      {
        title: 'Ansible',
        items: [
          { id: 'ansible-playbooks', label: 'Playbooks' },
          { id: 'ansible-roles', label: 'Roles' },
          { id: 'ansible-inventory', label: 'Inventory' },
          { id: 'ansible-vault', label: 'Vault' },
        ],
      },
      {
        title: 'Chef',
        items: [
          { id: 'chef-cookbooks', label: 'Cookbooks' },
          { id: 'chef-recipes', label: 'Recipes' },
          { id: 'chef-nodes', label: 'Nodes' },
        ],
      },
      {
        title: 'Puppet',
        items: [
          { id: 'puppet-manifests', label: 'Manifests' },
          { id: 'puppet-modules', label: 'Modules' },
          { id: 'puppet-agents', label: 'Agents' },
        ],
      },
      {
        title: 'SaltStack',
        items: [
          { id: 'salt-states', label: 'States' },
          { id: 'salt-pillars', label: 'Pillars' },
          { id: 'salt-grains', label: 'Grains' },
        ],
      },
    ],
  },
  {
    title: 'Containers & Orchestration',
    subsections: [
      {
        title: 'Docker',
        items: [
          { id: 'docker-build', label: 'Build Images' },
          { id: 'docker-run', label: 'Run Containers' },
          { id: 'docker-networks', label: 'Networks' },
          { id: 'docker-volumes', label: 'Volumes' },
        ],
      },
      {
        title: 'Docker Compose',
        items: [
          { id: 'compose-services', label: 'Services' },
          { id: 'compose-networks', label: 'Networks' },
          { id: 'compose-volumes', label: 'Volumes' },
        ],
      },
      {
        title: 'Kubernetes',
        items: [
          { id: 'k8s-deployments', label: 'Deployments' },
          { id: 'k8s-services', label: 'Services' },
          { id: 'k8s-ingress', label: 'Ingress' },
          { id: 'k8s-configmaps', label: 'ConfigMaps' },
        ],
      },
      {
        title: 'Helm',
        items: [
          { id: 'helm-charts', label: 'Charts' },
          { id: 'helm-releases', label: 'Releases' },
          { id: 'helm-repos', label: 'Repositories' },
        ],
      },
      {
        title: 'Nomad',
        items: [
          { id: 'nomad-jobs', label: 'Jobs' },
          { id: 'nomad-tasks', label: 'Tasks' },
          { id: 'nomad-cluster', label: 'Cluster' },
        ],
      },
    ],
  },
  {
    title: 'CI/CD Platforms',
    subsections: [
      {
        title: 'GitHub Actions',
        items: [
          { id: 'github-workflows', label: 'Workflows' },
          { id: 'github-jobs', label: 'Jobs' },
          { id: 'github-secrets', label: 'Secrets' },
        ],
      },
      {
        title: 'GitLab CI/CD',
        items: [
          { id: 'gitlab-pipelines', label: 'Pipelines' },
          { id: 'gitlab-runners', label: 'Runners' },
          { id: 'gitlab-variables', label: 'Variables' },
        ],
      },
      {
        title: 'Jenkins',
        items: [
          { id: 'jenkins-pipelines', label: 'Pipelines' },
          { id: 'jenkins-jobs', label: 'Jobs' },
          { id: 'jenkins-plugins', label: 'Plugins' },
        ],
      },
      {
        title: 'CircleCI',
        items: [
          { id: 'circleci-config', label: 'Configuration' },
          { id: 'circleci-orbs', label: 'Orbs' },
          { id: 'circleci-workflows', label: 'Workflows' },
        ],
      },
      {
        title: 'Azure DevOps',
        items: [
          { id: 'azure-pipelines', label: 'Pipelines' },
          { id: 'azure-repos', label: 'Repos' },
          { id: 'azure-artifacts', label: 'Artifacts' },
        ],
      },
    ],
  },
  {
    title: 'Secret Management & IAM',
    subsections: [
      {
        title: 'HashiCorp Vault',
        items: [
          { id: 'vault-secrets', label: 'Secrets Engine' },
          { id: 'vault-auth', label: 'Auth Methods' },
          { id: 'vault-policies', label: 'Policies' },
        ],
      },
      {
        title: 'AWS Secrets Manager',
        items: [
          { id: 'aws-secrets-create', label: 'Create Secrets' },
          { id: 'aws-secrets-rotate', label: 'Rotation' },
          { id: 'aws-secrets-retrieve', label: 'Retrieve' },
        ],
      },
      {
        title: 'Azure Key Vault',
        items: [
          { id: 'azure-kv-secrets', label: 'Secrets' },
          { id: 'azure-kv-keys', label: 'Keys' },
          { id: 'azure-kv-certs', label: 'Certificates' },
        ],
      },
      {
        title: 'GCP Secret Manager',
        items: [
          { id: 'gcp-secrets-create', label: 'Create Secrets' },
          { id: 'gcp-secrets-versions', label: 'Versions' },
          { id: 'gcp-secrets-access', label: 'Access Control' },
        ],
      },
      {
        title: 'SOPS',
        items: [
          { id: 'sops-encrypt', label: 'Encryption' },
          { id: 'sops-decrypt', label: 'Decryption' },
          { id: 'sops-sealed', label: 'Sealed Secrets' },
        ],
      },
    ],
  },
  {
    title: 'Observability & Monitoring',
    subsections: [
      {
        title: 'Prometheus & Grafana',
        items: [
          { id: 'prometheus-metrics', label: 'Metrics Collection' },
          { id: 'prometheus-alerts', label: 'Alerting Rules' },
          { id: 'grafana-dashboards', label: 'Dashboards' },
        ],
      },
      {
        title: 'Datadog',
        items: [
          { id: 'datadog-agents', label: 'Agents' },
          { id: 'datadog-monitors', label: 'Monitors' },
          { id: 'datadog-apm', label: 'APM' },
        ],
      },
      {
        title: 'New Relic',
        items: [
          { id: 'newrelic-apm', label: 'APM' },
          { id: 'newrelic-infra', label: 'Infrastructure' },
          { id: 'newrelic-alerts', label: 'Alerts' },
        ],
      },
      {
        title: 'AWS CloudWatch',
        items: [
          { id: 'cloudwatch-logs', label: 'Logs' },
          { id: 'cloudwatch-metrics', label: 'Metrics' },
          { id: 'cloudwatch-alarms', label: 'Alarms' },
        ],
      },
      {
        title: 'ELK Stack',
        items: [
          { id: 'elk-elasticsearch', label: 'Elasticsearch' },
          { id: 'elk-logstash', label: 'Logstash' },
          { id: 'elk-kibana', label: 'Kibana' },
        ],
      },
      {
        title: 'Sentry',
        items: [
          { id: 'sentry-errors', label: 'Error Tracking' },
          { id: 'sentry-performance', label: 'Performance' },
          { id: 'sentry-releases', label: 'Releases' },
        ],
      },
      {
        title: 'OpenTelemetry',
        items: [
          { id: 'otel-traces', label: 'Traces' },
          { id: 'otel-metrics', label: 'Metrics' },
          { id: 'otel-logs', label: 'Logs' },
        ],
      },
    ],
  },
  {
    title: 'Networking & Security',
    subsections: [
      {
        title: 'Cloudflare',
        items: [
          { id: 'cloudflare-dns', label: 'DNS Management' },
          { id: 'cloudflare-cdn', label: 'CDN' },
          { id: 'cloudflare-waf', label: 'WAF Rules' },
        ],
      },
      {
        title: 'Traefik',
        items: [
          { id: 'traefik-routes', label: 'Routes' },
          { id: 'traefik-middleware', label: 'Middleware' },
          { id: 'traefik-tls', label: 'TLS Config' },
        ],
      },
      {
        title: 'NGINX',
        items: [
          { id: 'nginx-server', label: 'Server Blocks' },
          { id: 'nginx-proxy', label: 'Reverse Proxy' },
          { id: 'nginx-lb', label: 'Load Balancing' },
        ],
      },
      {
        title: "Let's Encrypt",
        items: [
          { id: 'letsencrypt-certs', label: 'Certificates' },
          { id: 'letsencrypt-renewal', label: 'Auto Renewal' },
        ],
      },
      {
        title: 'Cert-Manager',
        items: [
          { id: 'certmgr-issuers', label: 'Issuers' },
          { id: 'certmgr-certs', label: 'Certificates' },
        ],
      },
      {
        title: 'AWS Security',
        items: [
          { id: 'aws-waf-rules', label: 'WAF Rules' },
          { id: 'aws-sg', label: 'Security Groups' },
          { id: 'aws-nacl', label: 'Network ACLs' },
        ],
      },
    ],
  },
  {
    title: 'Databases & Storage',
    subsections: [
      {
        title: 'AWS RDS',
        items: [
          { id: 'rds-instances', label: 'Instances' },
          { id: 'rds-replicas', label: 'Read Replicas' },
          { id: 'rds-snapshots', label: 'Snapshots' },
        ],
      },
      {
        title: 'GCP Cloud SQL',
        items: [
          { id: 'cloudsql-instances', label: 'Instances' },
          { id: 'cloudsql-replicas', label: 'Replicas' },
          { id: 'cloudsql-backup', label: 'Backups' },
        ],
      },
      {
        title: 'Azure SQL',
        items: [
          { id: 'azuresql-db', label: 'Databases' },
          { id: 'azuresql-pools', label: 'Elastic Pools' },
          { id: 'azuresql-backup', label: 'Backups' },
        ],
      },
      {
        title: 'MongoDB Atlas',
        items: [
          { id: 'mongodb-clusters', label: 'Clusters' },
          { id: 'mongodb-users', label: 'Users' },
          { id: 'mongodb-backup', label: 'Backups' },
        ],
      },
      {
        title: 'Neon / Supabase',
        items: [
          { id: 'neon-projects', label: 'Projects' },
          { id: 'supabase-auth', label: 'Auth' },
          { id: 'supabase-storage', label: 'Storage' },
        ],
      },
      {
        title: 'PlanetScale',
        items: [
          { id: 'planetscale-db', label: 'Databases' },
          { id: 'planetscale-branches', label: 'Branches' },
          { id: 'planetscale-deploys', label: 'Deploy Requests' },
        ],
      },
      {
        title: 'Redis',
        items: [
          { id: 'redis-instances', label: 'Instances' },
          { id: 'redis-cluster', label: 'Cluster Mode' },
          { id: 'upstash-redis', label: 'Upstash Redis' },
        ],
      },
      {
        title: 'Object Storage',
        items: [
          { id: 'minio-buckets', label: 'MinIO Buckets' },
          { id: 's3-buckets', label: 'S3 Buckets' },
          { id: 'gcs-buckets', label: 'GCS Buckets' },
        ],
      },
    ],
  },
  {
    title: 'Git Repositories',
    subsections: [
      {
        title: 'GitHub',
        items: [
          { id: 'github-repos', label: 'Repositories' },
          { id: 'github-branches', label: 'Branches' },
          { id: 'github-prs', label: 'Pull Requests' },
        ],
      },
      {
        title: 'GitLab',
        items: [
          { id: 'gitlab-projects', label: 'Projects' },
          { id: 'gitlab-mrs', label: 'Merge Requests' },
          { id: 'gitlab-registry', label: 'Container Registry' },
        ],
      },
      {
        title: 'Bitbucket',
        items: [
          { id: 'bitbucket-repos', label: 'Repositories' },
          { id: 'bitbucket-prs', label: 'Pull Requests' },
          { id: 'bitbucket-pipelines', label: 'Pipelines' },
        ],
      },
    ],
  },
  {
    title: 'Serverless Platforms',
    subsections: [
      {
        title: 'AWS Lambda',
        items: [
          { id: 'lambda-functions', label: 'Functions' },
          { id: 'lambda-layers', label: 'Layers' },
          { id: 'lambda-triggers', label: 'Triggers' },
        ],
      },
      {
        title: 'Google Cloud Functions',
        items: [
          { id: 'gcf-deploy', label: 'Deploy Functions' },
          { id: 'gcf-triggers', label: 'Triggers' },
          { id: 'gcf-runtime', label: 'Runtimes' },
        ],
      },
      {
        title: 'Azure Functions',
        items: [
          { id: 'azure-func-deploy', label: 'Deploy' },
          { id: 'azure-func-bindings', label: 'Bindings' },
          { id: 'azure-func-triggers', label: 'Triggers' },
        ],
      },
      {
        title: 'Edge Functions',
        items: [
          { id: 'vercel-edge', label: 'Vercel Functions' },
          { id: 'netlify-edge', label: 'Netlify Functions' },
        ],
      },
      {
        title: 'OpenFaaS',
        items: [
          { id: 'openfaas-deploy', label: 'Deploy Functions' },
          { id: 'openfaas-gateway', label: 'Gateway' },
          { id: 'openfaas-scale', label: 'Auto-scaling' },
        ],
      },
    ],
  },
  {
    title: 'Message Queues & Events',
    subsections: [
      {
        title: 'Apache Kafka',
        items: [
          { id: 'kafka-topics', label: 'Topics' },
          { id: 'kafka-producers', label: 'Producers' },
          { id: 'kafka-consumers', label: 'Consumers' },
        ],
      },
      {
        title: 'RabbitMQ',
        items: [
          { id: 'rabbitmq-queues', label: 'Queues' },
          { id: 'rabbitmq-exchanges', label: 'Exchanges' },
          { id: 'rabbitmq-bindings', label: 'Bindings' },
        ],
      },
      {
        title: 'AWS SQS',
        items: [
          { id: 'sqs-queues', label: 'Queues' },
          { id: 'sqs-fifo', label: 'FIFO Queues' },
          { id: 'sqs-dlq', label: 'Dead Letter Queues' },
        ],
      },
      {
        title: 'GCP Pub/Sub',
        items: [
          { id: 'pubsub-topics', label: 'Topics' },
          { id: 'pubsub-subscriptions', label: 'Subscriptions' },
          { id: 'pubsub-schemas', label: 'Schemas' },
        ],
      },
      {
        title: 'NATS',
        items: [
          { id: 'nats-streams', label: 'Streams' },
          { id: 'nats-subjects', label: 'Subjects' },
          { id: 'nats-jetstream', label: 'JetStream' },
        ],
      },
    ],
  },
  {
    title: 'IaC Tools & Backends',
    subsections: [
      {
        title: 'Terraform',
        items: [
          { id: 'terraform-providers', label: 'Providers' },
          { id: 'terraform-modules', label: 'Modules' },
          { id: 'terraform-state', label: 'State Management' },
        ],
      },
      {
        title: 'Pulumi',
        items: [
          { id: 'pulumi-stacks', label: 'Stacks' },
          { id: 'pulumi-resources', label: 'Resources' },
          { id: 'pulumi-config', label: 'Configuration' },
        ],
      },
      {
        title: 'Terragrunt',
        items: [
          { id: 'terragrunt-config', label: 'Configuration' },
          { id: 'terragrunt-dependencies', label: 'Dependencies' },
          { id: 'terragrunt-remote', label: 'Remote State' },
        ],
      },
      {
        title: 'Packer',
        items: [
          { id: 'packer-templates', label: 'Templates' },
          { id: 'packer-builders', label: 'Builders' },
          { id: 'packer-provisioners', label: 'Provisioners' },
        ],
      },
    ],
  },
];

export default function Docs() {
  const [expandedSections, setExpandedSections] = useState(['Getting Started']);
  const [expandedSubsections, setExpandedSubsections] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState('quickstart');

  const toggleSection = (section) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const toggleSubsection = (key) => {
    setExpandedSubsections(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  placeholder="Search docs..." 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>

              <div className="h-[calc(100vh-200px)] overflow-y-auto">
                <nav className="space-y-2">
                  {docSections.map((section) => (
                    <div key={section.title} className="space-y-1 border-l-2 border-gray-200 pl-1">
                      <button
                        onClick={() => toggleSection(section.title)}
                        className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-semibold rounded-md hover:bg-gray-100 transition-colors text-gray-900"
                      >
                        {section.title}
                        {expandedSections.includes(section.title) ? (
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-500" />
                        )}
                      </button>
                      
                      {expandedSections.includes(section.title) && (
                        <div className="ml-3 space-y-0.5 mt-1">
                          {section.items?.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => setSelectedDoc(item.id)}
                              className={`block w-full text-left px-4 py-2 text-sm rounded-md transition-all ${
                                selectedDoc === item.id
                                  ? 'bg-blue-600 text-white font-medium shadow-sm'
                                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50"></span>
                                {item.label}
                              </span>
                            </button>
                          ))}
                          
                          {section.subsections?.map((subsection) => {
                            const key = `${section.title}::${subsection.title}`;
                            const open = expandedSubsections.includes(key);
                            return (
                              <div key={subsection.title} className="ml-3 mt-3 border-l-2 border-gray-200 pl-2">
                                <button
                                  onClick={() => toggleSubsection(key)}
                                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-medium rounded-md hover:bg-gray-100 transition-colors text-gray-700"
                                >
                                  <span className="uppercase tracking-wider">{subsection.title}</span>
                                  {open ? <ChevronDown className="h-3.5 w-3.5 text-gray-500" /> : <ChevronRight className="h-3.5 w-3.5 text-gray-500" />}
                                </button>
                                {open && (
                                  <div className="mt-1 space-y-0.5 ml-1">
                                    {subsection.items.map((item) => (
                                      <button
                                        key={item.id}
                                        onClick={() => setSelectedDoc(item.id)}
                                        className={`block w-full text-left px-4 py-2 text-sm rounded-md transition-all ${
                                          selectedDoc === item.id
                                            ? 'bg-blue-600 text-white font-medium shadow-sm'
                                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`}
                                      >
                                        <span className="flex items-center gap-2">
                                          <span className="w-1 h-1 rounded-full bg-current opacity-40"></span>
                                          {item.label}
                                        </span>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <main className="space-y-8">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-2 text-gray-900">Documentation Coming Soon</h2>
              <p className="text-gray-600">
                This section is currently under development. Selected: <span className="font-mono text-blue-600">{selectedDoc}</span>
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
