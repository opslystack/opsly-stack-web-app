// Mock API for projects - replace with real backend calls later
export interface Project {
  id: string;
  name: string;
  provider: 'aws' | 'gcp' | 'azure';
  createdAt: string;
}

export const fetchProjects = async (): Promise<Project[]> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return [
    { id: '1', name: 'Production Infrastructure', provider: 'aws', createdAt: new Date().toISOString() },
    { id: '2', name: 'Development Environment', provider: 'gcp', createdAt: new Date().toISOString() },
  ];
};

export const createProject = async (name: string, provider: 'aws' | 'gcp' | 'azure'): Promise<Project> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return {
    id: Date.now().toString(),
    name,
    provider,
    createdAt: new Date().toISOString(),
  };
};
