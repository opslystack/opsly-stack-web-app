import { AppDispatch } from '../store';
import { setProjects, setLoading, setError, addProject } from '../slices/projectsSlice';

// Simulated API calls - replace with real API calls later
export const fetchProjects = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const projects = [
      { id: '1', name: 'Production Infrastructure', provider: 'aws' as const, createdAt: new Date().toISOString() },
      { id: '2', name: 'Development Environment', provider: 'gcp' as const, createdAt: new Date().toISOString() },
    ];
    dispatch(setProjects(projects));
  } catch (error) {
    dispatch(setError(error instanceof Error ? error.message : 'Failed to fetch projects'));
  } finally {
    dispatch(setLoading(false));
  }
};

export const createProject = (name: string, provider: 'aws' | 'gcp' | 'azure') => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const newProject = {
      id: Date.now().toString(),
      name,
      provider,
      createdAt: new Date().toISOString(),
    };
    dispatch(addProject(newProject));
  } catch (error) {
    dispatch(setError(error instanceof Error ? error.message : 'Failed to create project'));
  } finally {
    dispatch(setLoading(false));
  }
};
