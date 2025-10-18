import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from './slices/projectsSlice';
import docsReducer from './slices/docsSlice';

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    docs: docsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
