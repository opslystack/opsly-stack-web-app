import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Server, Workflow, Container, GitBranch, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CodeBlock } from '@/components/CodeBlock';
import { motion } from 'framer-motion';

const sampleCode = `from opsly import Infrastructure

# Define your infrastructure in Python
app = Infrastructure("production")

# Create VPC with simple config
vpc = app.vpc(
    name="prod-vpc",
    cidr="10.0.0.0/16",
    region="us-east-1"
)

# Add EC2 instances
web_servers = app.ec2_instance(
    name="web-server",
    instance_type="t3.medium",
    count=3,
    vpc=vpc
)

# Deploy with one command
app.deploy()`;

const features = [
  {
    icon: Cloud,
    title: 'Multi-Cloud Support',
    description: 'Deploy seamlessly across AWS, GCP, and Azure with a unified Python DSL.',
  },
  {
    icon: Server,
    title: 'Infrastructure as Code',
    description: 'Write simple Python scripts instead of complex Terraform configurations.',
  },
  {
    icon: Workflow,
    title: 'Automated Ansible',
    description: 'Built-in configuration management with Ansible integration out of the box.',
  },
  {
    icon: GitBranch,
    title: 'CI/CD Integration',
    description: 'Native GitHub Actions, Jenkins, and GitLab CI/CD pipeline support.',
  },
  {
    icon: Container,
    title: 'Docker & Kubernetes',
    description: 'Container orchestration and deployment made simple and automated.',
  },
  {
    icon: Lock,
    title: 'Secure by Default',
    description: 'Best practices and security policies built into every deployment.',
  },
];

const platforms = [
  { name: 'AWS', logo: '☁️' },
  { name: 'GCP', logo: '🌐' },
  { name: 'Azure', logo: '⚡' },
  { name: 'Docker', logo: '🐳' },
  { name: 'Kubernetes', logo: '⎈' },
  { name: 'Ansible', logo: '🔧' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="container mx-auto px-4 py-24 md:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Your One-Stop{' '}
              <span className="gradient-text">Cloud & DevOps</span>{' '}
              Automation Platform
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Write simple Python scripts or use our no-code UI to deploy full cloud infrastructure in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/auth">
                <Button size="lg" className="gradient-primary shadow-glow text-lg px-8">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/docs">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Documentation
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6 pt-8">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg glass-card"
                >
                  <span className="text-2xl">{platform.logo}</span>
                  <span className="text-sm font-medium">{platform.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Code Demo Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Deploy Infrastructure in Minutes
              </h2>
              <p className="text-lg text-muted-foreground">
                Simple Python syntax that feels natural to developers
              </p>
            </div>
            <CodeBlock code={sampleCode} language="python" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Deploy
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete DevOps automation platform with all the tools you need
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full glass-card hover:shadow-glow transition-all duration-300">
                  <div className="gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Deploying in Minutes
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of developers automating their infrastructure with Opsly
            </p>
            <Link to="/auth">
              <Button size="lg" className="gradient-primary shadow-glow text-lg px-8">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
