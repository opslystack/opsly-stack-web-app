// Mock API for documentation - replace with real backend calls later
export interface DocFunction {
  id: string;
  name: string;
  description: string;
}

export interface DocTool {
  id: string;
  name: string;
  icon: string;
  functions: DocFunction[];
}

export const fetchDocsSidebar = async (): Promise<DocTool[]> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return [
    {
      id: 'aws',
      name: 'AWS',
      icon: 'Cloud',
      functions: [
        { id: 'ec2', name: 'EC2 Instances', description: 'Manage EC2 instances and configurations' },
        { id: 'rds', name: 'RDS Databases', description: 'Database management and scaling' },
        { id: 's3', name: 'S3 Storage', description: 'Object storage and CDN' },
        { id: 'lambda', name: 'Lambda Functions', description: 'Serverless compute' },
      ],
    },
    {
      id: 'gcp',
      name: 'Google Cloud',
      icon: 'Cloud',
      functions: [
        { id: 'compute', name: 'Compute Engine', description: 'Virtual machines on Google Cloud' },
        { id: 'storage', name: 'Cloud Storage', description: 'Object storage service' },
        { id: 'functions', name: 'Cloud Functions', description: 'Event-driven serverless functions' },
      ],
    },
    {
      id: 'azure',
      name: 'Azure',
      icon: 'Cloud',
      functions: [
        { id: 'vm', name: 'Virtual Machines', description: 'Azure compute resources' },
        { id: 'blob', name: 'Blob Storage', description: 'Object storage for unstructured data' },
        { id: 'functions', name: 'Azure Functions', description: 'Serverless compute service' },
      ],
    },
    {
      id: 'terraform',
      name: 'Terraform',
      icon: 'FileCode',
      functions: [
        { id: 'init', name: 'Initialize', description: 'Initialize Terraform configuration' },
        { id: 'plan', name: 'Plan', description: 'Preview infrastructure changes' },
        { id: 'apply', name: 'Apply', description: 'Apply infrastructure changes' },
        { id: 'destroy', name: 'Destroy', description: 'Destroy managed infrastructure' },
      ],
    },
    {
      id: 'ansible',
      name: 'Ansible',
      icon: 'Settings',
      functions: [
        { id: 'playbook', name: 'Playbooks', description: 'Configuration management scripts' },
        { id: 'inventory', name: 'Inventory', description: 'Manage host inventories' },
        { id: 'roles', name: 'Roles', description: 'Reusable automation content' },
      ],
    },
    {
      id: 'git',
      name: 'Git',
      icon: 'GitBranch',
      functions: [
        { id: 'commit', name: 'Commit', description: 'Save changes to repository' },
        { id: 'push', name: 'Push', description: 'Upload commits to remote' },
        { id: 'pull', name: 'Pull', description: 'Download remote changes' },
        { id: 'branch', name: 'Branch', description: 'Manage code branches' },
      ],
    },
  ];
};

export const fetchFunctionDetails = async (toolId: string, functionId: string): Promise<DocFunction> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const tools = await fetchDocsSidebar();
  const tool = tools.find(t => t.id === toolId);
  const func = tool?.functions.find(f => f.id === functionId);
  
  if (!func) {
    throw new Error('Function not found');
  }
  
  return func;
};
