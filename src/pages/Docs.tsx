import { useState, useEffect } from 'react';
import { Search, ChevronRight, ChevronDown } from 'lucide-react';
import * as docsApi from '@/api/docs';
import * as Icons from 'lucide-react';

export default function Docs() {
  const [tools, setTools] = useState<docsApi.DocTool[]>([]);
  const [expandedTools, setExpandedTools] = useState<string[]>([]);
  const [selectedFunction, setSelectedFunction] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDocs = async () => {
      try {
        const data = await docsApi.fetchDocsSidebar();
        setTools(data);
      } catch (error) {
        console.error('Failed to load docs:', error);
      } finally {
        setLoading(false);
      }
    };
    loadDocs();
  }, []);

  const toggleTool = (toolId: string) => {
    setExpandedTools(prev =>
      prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
    );
  };

  const handleFunctionClick = (toolId: string, functionId: string) => {
    setSelectedFunction(`${toolId}::${functionId}`);
  };

  const getIcon = (iconName: string) => {
    const Icon = Icons[iconName as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
    return Icon ? <Icon className="h-4 w-4" /> : null;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  placeholder="Search docs..." 
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" 
                />
              </div>

              <div className="h-[calc(100vh-200px)] overflow-y-auto">
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading...</div>
                ) : (
                  <nav className="space-y-2">
                    {tools.map((tool) => (
                      <div key={tool.id} className="space-y-1">
                        <button
                          onClick={() => toggleTool(tool.id)}
                          className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-semibold rounded-md hover:bg-accent transition-colors text-foreground"
                        >
                          <span className="flex items-center gap-2">
                            {getIcon(tool.icon)}
                            {tool.name}
                          </span>
                          {expandedTools.includes(tool.id) ? (
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          )}
                        </button>
                        
                        {expandedTools.includes(tool.id) && (
                          <div className="ml-3 space-y-0.5 mt-1">
                            {tool.functions.map((func) => (
                              <button
                                key={func.id}
                                onClick={() => handleFunctionClick(tool.id, func.id)}
                                className={`block w-full text-left px-4 py-2 text-sm rounded-md transition-all ${
                                  selectedFunction === `${tool.id}::${func.id}`
                                    ? 'bg-primary text-primary-foreground font-medium shadow-sm'
                                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50"></span>
                                  {func.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </nav>
                )}
              </div>
            </div>
          </aside>

          <main className="space-y-8">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-2 text-foreground">Documentation Coming Soon</h2>
              <p className="text-muted-foreground">
                This section is currently under development. 
                {selectedFunction && (
                  <span className="block mt-2">
                    Selected: <span className="font-mono text-primary">{selectedFunction}</span>
                  </span>
                )}
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
