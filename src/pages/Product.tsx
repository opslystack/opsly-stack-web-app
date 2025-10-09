import { Cloud, Code, Workflow, Shield, Zap, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Cloud,
    title: 'Multi-Cloud Support',
    description: 'Deploy across AWS, Google Cloud, and Microsoft Azure from a single platform. No vendor lock-in.',
    highlights: ['AWS', 'GCP', 'Azure', 'Unified API'],
  },
  {
    icon: Code,
    title: 'Unified Python DSL',
    description: 'Write infrastructure code in Python instead of learning multiple configuration languages.',
    highlights: ['Python-first', 'Type-safe', 'IDE support', 'Auto-complete'],
  },
  {
    icon: Workflow,
    title: 'One-Click Deployments',
    description: 'Deploy complex infrastructure with a single command. Rollback just as easily.',
    highlights: ['Fast deployment', 'Automatic rollback', 'State management', 'Drift detection'],
  },
  {
    icon: Shield,
    title: 'Built-in CI/CD',
    description: 'Integrated pipelines for GitHub Actions, Jenkins, and GitLab. No configuration needed.',
    highlights: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'Custom workflows'],
  },
  {
    icon: Zap,
    title: 'Ansible Integration',
    description: 'Automated configuration management with Ansible playbooks built into your deployments.',
    highlights: ['Auto-provisioning', 'Role management', 'Playbook templates', 'Inventory sync'],
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Share projects, manage permissions, and collaborate with your team seamlessly.',
    highlights: ['Role-based access', 'Audit logs', 'Team workspaces', 'Version control'],
  },
];

export default function Product() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-bold">
              Infrastructure Deployment{' '}
              <span className="gradient-text">Reimagined</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to deploy, manage, and scale your cloud infrastructure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full glass-card hover:shadow-glow transition-all duration-300">
                  <div className="gradient-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6">{feature.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">How Opsly Works</h2>
            
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="gradient-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Write Python Code</h3>
                  <p className="text-muted-foreground">
                    Define your infrastructure using our intuitive Python DSL. No need to learn complex configuration languages.
                  </p>
                </div>
              </motion.div>

              <div className="flex justify-center">
                <div className="h-16 w-px bg-gradient-to-b from-primary to-accent" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="gradient-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Opsly Orchestrates</h3>
                  <p className="text-muted-foreground">
                    Our platform translates your Python code into optimized Terraform configurations and Ansible playbooks.
                  </p>
                </div>
              </motion.div>

              <div className="flex justify-center">
                <div className="h-16 w-px bg-gradient-to-b from-accent to-primary" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="gradient-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-lg">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Infrastructure Up</h3>
                  <p className="text-muted-foreground">
                    Your infrastructure is deployed to your cloud provider with full monitoring and management capabilities.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
