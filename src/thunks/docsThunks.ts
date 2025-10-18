import { AppDispatch } from '@/store/store';
import { setTools, setFunctionDetails, setLoading, setError } from '@/store/slices/docsSlice';
import * as docsApi from '@/api/docs';

export const fetchDocsSidebar = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const tools = await docsApi.fetchDocsSidebar();
    dispatch(setTools(tools));
  } catch (error) {
    dispatch(setError(error instanceof Error ? error.message : 'Failed to fetch documentation'));
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchFunctionDetails = (toolId: string, functionId: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const details = await docsApi.fetchFunctionDetails(toolId, functionId);
    dispatch(setFunctionDetails(details));
  } catch (error) {
    dispatch(setError(error instanceof Error ? error.message : 'Failed to fetch function details'));
  } finally {
    dispatch(setLoading(false));
  }
};
