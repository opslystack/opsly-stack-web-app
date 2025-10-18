import { useState, useEffect } from 'react';
import { Search, ChevronRight, ChevronDown, AlertCircle } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { fetchDocsSidebar, fetchFunctionDetails } from '@/thunks/docsThunks';
import { CodeBlock } from '@/components/CodeBlock';
import { Badge } from '@/components/ui/badge';

export default function Docs() {
  const dispatch = useDispatch<AppDispatch>();
  const docsState = useSelector((state: RootState) => state.docs);
  const { tools = [], selectedFunctionDetails = null, loading = false, error = null } = docsState || {};
  const [expandedTools, setExpandedTools] = useState<string[]>([]);
  const [selectedFunction, setSelectedFunction] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchDocsSidebar());
  }, [dispatch]);

  const toggleTool = (toolId: string) => {
    setExpandedTools(prev =>
      prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
    );
  };

  const handleFunctionClick = (toolId: string, functionId: string) => {
    setSelectedFunction(`${toolId}::${functionId}`);
    dispatch(fetchFunctionDetails(toolId, functionId));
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
            {!selectedFunctionDetails ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-semibold mb-2 text-foreground">Select a Function</h2>
                <p className="text-muted-foreground">
                  Choose a function from the sidebar to view detailed documentation.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2 text-foreground">{selectedFunctionDetails.name}</h1>
                  <p className="text-lg text-muted-foreground">{selectedFunctionDetails.description}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h2 className="text-xl font-semibold mb-2 text-foreground">Overview</h2>
                    <p className="text-foreground">{selectedFunctionDetails.longDescription}</p>
                  </div>

                  {selectedFunctionDetails.parameters.length > 0 && (
                    <div>
                      <h2 className="text-xl font-semibold mb-3 text-foreground">Parameters</h2>
                      <div className="space-y-3">
                        {selectedFunctionDetails.parameters.map((param) => (
                          <div key={param.name} className="border border-border rounded-lg p-4 bg-card">
                            <div className="flex items-center gap-2 mb-2">
                              <code className="text-sm font-mono text-primary">{param.name}</code>
                              <Badge variant={param.required ? 'destructive' : 'secondary'}>
                                {param.required ? 'Required' : 'Optional'}
                              </Badge>
                              <span className="text-xs text-muted-foreground">{param.type}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">{param.description}</p>
                            {param.default && (
                              <p className="text-xs text-muted-foreground">
                                Default: <code className="text-primary">{param.default}</code>
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedFunctionDetails.commonErrors.length > 0 && (
                    <div>
                      <h2 className="text-xl font-semibold mb-3 text-foreground">Common Errors</h2>
                      <div className="space-y-3">
                        {selectedFunctionDetails.commonErrors.map((error, index) => (
                          <div key={index} className="border border-border rounded-lg p-4 bg-card">
                            <div className="flex items-start gap-2 mb-2">
                              <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground mb-1">{error.code}</h3>
                                <p className="text-sm text-muted-foreground mb-2">{error.description}</p>
                                <div className="bg-muted p-3 rounded-md">
                                  <p className="text-sm font-medium text-foreground mb-1">Solution:</p>
                                  <p className="text-sm text-muted-foreground">{error.solution}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedFunctionDetails.example && (
                    <div>
                      <h2 className="text-xl font-semibold mb-3 text-foreground">Example</h2>
                      <CodeBlock code={selectedFunctionDetails.example} language="typescript" />
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
