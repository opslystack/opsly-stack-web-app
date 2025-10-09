import { useState } from 'react';
import { Plus, Trash2, Download, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CodeBlock } from '@/components/CodeBlock';

interface Resource {
  id: string;
  type: string;
  name: string;
  config: Record<string, string>;
}

export default function Builder() {
  const [provider, setProvider] = useState('aws');
  const [resources, setResources] = useState<Resource[]>([]);
  const [selectedResource, setSelectedResource] = useState<string | null>(null);

  const addResource = (type: string) => {
    const newResource: Resource = {
      id: Date.now().toString(),
      type,
      name: `${type}-${resources.length + 1}`,
      config: {},
    };
    setResources([...resources, newResource]);
    setSelectedResource(newResource.id);
  };

  const removeResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
    if (selectedResource === id) {
      setSelectedResource(null);
    }
  };

  const generateCode = () => {
    let code = `from opsly import Infrastructure\n\napp = Infrastructure("my-project")\n\n`;
    
    resources.forEach(resource => {
      code += `# ${resource.type}\n`;
      code += `${resource.name} = app.${resource.type}(\n`;
      code += `    name="${resource.name}",\n`;
      Object.entries(resource.config).forEach(([key, value]) => {
        code += `    ${key}="${value}",\n`;
      });
      code += `)\n\n`;
    });
    
    code += `# Deploy infrastructure\napp.deploy()`;
    return code;
  };

  const resourceTypes = {
    aws: ['vpc', 'ec2_instance', 'rds_instance', 's3_bucket', 'lambda_function'],
    gcp: ['network', 'compute_instance', 'sql_database', 'storage_bucket'],
    azure: ['virtual_network', 'virtual_machine', 'sql_server', 'storage_account'],
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">No-Code Infrastructure Builder</h1>
          <p className="text-lg text-muted-foreground">
            Visually design your infrastructure and export to Python code
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Builder Panel */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <Label>Cloud Provider</Label>
                  <Select value={provider} onValueChange={setProvider}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aws">AWS</SelectItem>
                      <SelectItem value="gcp">Google Cloud</SelectItem>
                      <SelectItem value="azure">Microsoft Azure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-2 block">Add Resource</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {resourceTypes[provider as keyof typeof resourceTypes].map((type) => (
                      <Button
                        key={type}
                        variant="outline"
                        size="sm"
                        onClick={() => addResource(type)}
                        className="justify-start"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        {type.replace(/_/g, ' ')}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Resources ({resources.length})</h3>
              <div className="space-y-2">
                {resources.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No resources added yet. Click the buttons above to add resources.
                  </p>
                ) : (
                  resources.map((resource) => (
                    <div
                      key={resource.id}
                      className={`flex items-center justify-between p-3 rounded-md border transition-colors ${
                        selectedResource === resource.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:bg-secondary/50'
                      }`}
                    >
                      <button
                        onClick={() => setSelectedResource(resource.id)}
                        className="flex-1 text-left"
                      >
                        <div className="font-medium">{resource.name}</div>
                        <div className="text-xs text-muted-foreground">{resource.type}</div>
                      </button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeResource(resource.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </Card>

            {selectedResource && (
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Configure Resource</h3>
                <div className="space-y-3">
                  <div>
                    <Label>Resource Name</Label>
                    <Input
                      value={resources.find(r => r.id === selectedResource)?.name || ''}
                      onChange={(e) => {
                        setResources(resources.map(r =>
                          r.id === selectedResource ? { ...r, name: e.target.value } : r
                        ));
                      }}
                    />
                  </div>
                  <div>
                    <Label>Region</Label>
                    <Input placeholder="us-east-1" />
                  </div>
                  <div>
                    <Label>Instance Type</Label>
                    <Input placeholder="t3.medium" />
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Code Preview Panel */}
          <div className="space-y-6 lg:sticky lg:top-20 h-fit">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Generated Code</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button size="sm" className="gradient-primary">
                    <Play className="h-4 w-4 mr-2" />
                    Deploy
                  </Button>
                </div>
              </div>
              <CodeBlock code={generateCode()} language="python" />
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Deployment Preview</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Provider:</span>
                  <span className="font-medium">{provider.toUpperCase()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Resources:</span>
                  <span className="font-medium">{resources.length}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Estimated Cost:</span>
                  <span className="font-medium">$0.00/month</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
