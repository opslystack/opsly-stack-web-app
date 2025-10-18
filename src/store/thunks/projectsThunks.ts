import { AppDispatch } from '../store';
import { setProjects, setLoading, setError, addProject } from '../slices/projectsSlice';
import * as projectsApi from '../../api/projects';

export const fetchProjects = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const projects = await projectsApi.fetchProjects();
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
    const newProject = await projectsApi.createProject(name, provider);
    dispatch(addProject(newProject));
  } catch (error) {
    dispatch(setError(error instanceof Error ? error.message : 'Failed to create project'));
  } finally {
    dispatch(setLoading(false));
  }
};
