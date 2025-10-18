// Mock API for documentation - replace with real backend calls later
export interface DocFunctionParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default?: string;
}

export interface DocFunctionError {
  code: string;
  description: string;
  solution: string;
}

export interface DocFunction {
  id: string;
  name: string;
  description: string;
}

export interface DocFunctionDetails extends DocFunction {
  longDescription: string;
  parameters: DocFunctionParam[];
  commonErrors: DocFunctionError[];
  example: string;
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

export const fetchFunctionDetails = async (toolId: string, functionId: string): Promise<DocFunctionDetails> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Mock detailed function data
  const functionDetailsMap: Record<string, DocFunctionDetails> = {
    'aws::ec2': {
      id: 'ec2',
      name: 'EC2 Instances',
      description: 'Manage EC2 instances and configurations',
      longDescription: 'Amazon EC2 provides scalable computing capacity in the AWS Cloud. Use EC2 to launch virtual servers, configure security and networking, and manage storage.',
      parameters: [
        { name: 'instance_type', type: 'string', required: true, description: 'The instance type (e.g., t2.micro, t3.medium)', default: 't2.micro' },
        { name: 'ami_id', type: 'string', required: true, description: 'Amazon Machine Image ID' },
        { name: 'key_name', type: 'string', required: false, description: 'SSH key pair name for instance access' },
        { name: 'security_groups', type: 'array', required: false, description: 'List of security group IDs', default: '[]' },
      ],
      commonErrors: [
        { code: 'InsufficientInstanceCapacity', description: 'Not enough capacity in the selected AZ', solution: 'Try a different instance type or availability zone' },
        { code: 'InvalidAMIID.NotFound', description: 'The specified AMI does not exist', solution: 'Verify the AMI ID is correct and available in your region' },
        { code: 'UnauthorizedOperation', description: 'IAM permissions are insufficient', solution: 'Ensure your IAM role has ec2:RunInstances permission' },
      ],
      example: `resource "aws_instance" "example" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  key_name      = "my-key-pair"
  
  tags = {
    Name = "example-instance"
  }
}`,
    },
    'terraform::init': {
      id: 'init',
      name: 'Initialize',
      description: 'Initialize Terraform configuration',
      longDescription: 'The terraform init command initializes a working directory containing Terraform configuration files. This is the first command to run after writing a new configuration.',
      parameters: [
        { name: 'backend-config', type: 'string', required: false, description: 'Backend configuration key-value pairs' },
        { name: 'upgrade', type: 'boolean', required: false, description: 'Upgrade modules and plugins to newest versions', default: 'false' },
        { name: 'reconfigure', type: 'boolean', required: false, description: 'Reconfigure the backend ignoring saved configuration', default: 'false' },
      ],
      commonErrors: [
        { code: 'Backend Initialization Error', description: 'Failed to configure backend', solution: 'Check backend configuration in your terraform block and ensure credentials are set' },
        { code: 'Module Download Error', description: 'Unable to download required modules', solution: 'Verify network connectivity and module source URLs' },
        { code: 'Plugin Download Error', description: 'Failed to download provider plugins', solution: 'Check internet connection and Terraform registry accessibility' },
      ],
      example: `# Initialize with backend configuration
terraform init -backend-config="bucket=my-terraform-state"

# Initialize and upgrade providers
terraform init -upgrade`,
    },
    'git::commit': {
      id: 'commit',
      name: 'Commit',
      description: 'Save changes to repository',
      longDescription: 'Record changes to the repository with a descriptive message. Commits are the building blocks of your project history.',
      parameters: [
        { name: 'message', type: 'string', required: true, description: 'Commit message describing the changes' },
        { name: 'all', type: 'boolean', required: false, description: 'Automatically stage all modified files', default: 'false' },
        { name: 'amend', type: 'boolean', required: false, description: 'Modify the previous commit', default: 'false' },
      ],
      commonErrors: [
        { code: 'Nothing to Commit', description: 'No changes staged for commit', solution: 'Use git add to stage files before committing' },
        { code: 'Empty Commit Message', description: 'Commit message is required', solution: 'Provide a meaningful commit message using -m flag' },
        { code: 'Author Identity Unknown', description: 'Git user.name and user.email not configured', solution: 'Run git config --global user.name and user.email' },
      ],
      example: `# Commit staged changes
git commit -m "Add user authentication feature"

# Commit all modified files
git commit -a -m "Fix navigation bug"

# Amend previous commit
git commit --amend -m "Updated commit message"`,
    },
  };
  
  const key = `${toolId}::${functionId}`;
  const details = functionDetailsMap[key];
  
  if (!details) {
    // Return generic details if not found
    return {
      id: functionId,
      name: functionId,
      description: 'Function details',
      longDescription: 'Detailed information about this function will be available soon.',
      parameters: [],
      commonErrors: [],
      example: '// Example code coming soon',
    };
  }
  
  return details;
};
