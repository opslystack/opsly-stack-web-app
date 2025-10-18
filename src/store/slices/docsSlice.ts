import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DocTool, DocFunctionDetails } from '@/api/docs';

interface DocsState {
  tools: DocTool[];
  selectedFunctionDetails: DocFunctionDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: DocsState = {
  tools: [],
  selectedFunctionDetails: null,
  loading: false,
  error: null,
};

const docsSlice = createSlice({
  name: 'docs',
  initialState,
  reducers: {
    setTools: (state, action: PayloadAction<DocTool[]>) => {
      state.tools = action.payload;
      state.error = null;
    },
    setFunctionDetails: (state, action: PayloadAction<DocFunctionDetails>) => {
      state.selectedFunctionDetails = action.payload;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearFunctionDetails: (state) => {
      state.selectedFunctionDetails = null;
    },
  },
});

export const { setTools, setFunctionDetails, setLoading, setError, clearFunctionDetails } = docsSlice.actions;
export default docsSlice.reducer;
