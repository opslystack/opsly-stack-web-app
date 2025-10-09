import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Cloud, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RootState, AppDispatch } from '@/store/store';
import { fetchProjects } from '@/store/thunks/projectsThunks';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading } = useSelector((state: RootState) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const getProviderIcon = (provider: string) => {
    const icons: Record<string, string> = {
      aws: '☁️',
      gcp: '🌐',
      azure: '⚡',
    };
    return icons[provider] || '☁️';
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Projects</h1>
            <p className="text-muted-foreground">
              Manage and deploy your infrastructure
            </p>
          </div>
          <Link to="/builder">
            <Button className="gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-12 w-12 bg-muted rounded-lg mb-4" />
                <div className="h-6 bg-muted rounded mb-2" />
                <div className="h-4 bg-muted rounded w-2/3" />
              </Card>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <Card className="p-12 text-center glass-card">
            <div className="max-w-md mx-auto space-y-4">
              <Cloud className="h-16 w-16 mx-auto text-muted-foreground" />
              <h3 className="text-2xl font-bold">No projects yet</h3>
              <p className="text-muted-foreground">
                Get started by creating your first infrastructure project
              </p>
              <Link to="/builder">
                <Button className="gradient-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Project
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="p-6 glass-card hover:shadow-glow transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">
                    {getProviderIcon(project.provider)}
                  </div>
                  <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {project.provider.toUpperCase()}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Deploy
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
