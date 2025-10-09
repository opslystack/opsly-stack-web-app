import { Github, Twitter, Linkedin, MessageCircle, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const team = [
  { name: 'Alex Chen', role: 'CEO & Co-founder', avatar: '👨‍💼' },
  { name: 'Sarah Johnson', role: 'CTO & Co-founder', avatar: '👩‍💻' },
  { name: 'Michael Brown', role: 'Head of DevOps', avatar: '👨‍🔧' },
  { name: 'Emily Davis', role: 'Lead Developer', avatar: '👩‍💼' },
];

const stats = [
  { label: 'Active Users', value: '10,000+' },
  { label: 'Deployments/Month', value: '50,000+' },
  { label: 'GitHub Stars', value: '5,000+' },
  { label: 'Community Members', value: '15,000+' },
];

export default function Community() {
  return (
    <div className="min-h-screen">
      {/* Mission Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-bold">
              Our <span className="gradient-text">Mission</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We believe infrastructure deployment should be accessible to everyone. 
              Our mission is to simplify cloud operations and empower developers to 
              focus on building great products, not wrestling with complex configurations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet the Team</h2>
            <p className="text-lg text-muted-foreground">
              The people behind Opsly
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center glass-card hover:shadow-glow transition-all duration-300">
                  <div className="text-6xl mb-4">{member.avatar}</div>
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg text-muted-foreground">
              Connect with other developers and stay updated
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center glass-card hover:shadow-glow transition-all duration-300">
              <Github className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">GitHub</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Star our repo and contribute
              </p>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">Visit</Button>
              </a>
            </Card>

            <Card className="p-6 text-center glass-card hover:shadow-glow transition-all duration-300">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Discord</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Chat with the community
              </p>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">Join</Button>
              </a>
            </Card>

            <Card className="p-6 text-center glass-card hover:shadow-glow transition-all duration-300">
              <Twitter className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Twitter</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Follow for updates
              </p>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">Follow</Button>
              </a>
            </Card>

            <Card className="p-6 text-center glass-card hover:shadow-glow transition-all duration-300">
              <Linkedin className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">LinkedIn</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Professional network
              </p>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">Connect</Button>
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">Our Values</h2>
            
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <Users className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Developer-First</h3>
                  <p className="text-muted-foreground">
                    We build tools that developers love to use, with intuitive APIs and excellent documentation.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <Heart className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Open & Transparent</h3>
                  <p className="text-muted-foreground">
                    We believe in open source and transparent development. Our roadmap is public and community-driven.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <Users className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Community-Driven</h3>
                  <p className="text-muted-foreground">
                    Our community shapes the future of Opsly. We listen, iterate, and build together.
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
