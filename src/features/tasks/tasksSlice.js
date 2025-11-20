import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiClient } from '../../api/client';

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async () => {
  const res = await apiClient.get('/tasks');
  return res.data;
});

export const createTask = createAsyncThunk('tasks/create', async (payload) => {
  const res = await apiClient.post('/tasks', payload);
  return res.data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }) => {
  const res = await apiClient.put(`/tasks/${id}`, data);
  return res.data;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await apiClient.delete(`/tasks/${id}`);
  return id;
});

export const completeTask = createAsyncThunk('tasks/complete', async (id) => {
  const res = await apiClient.patch(`/tasks/${id}/complete`);
  return res.data;
});

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  filterStatus: 'all',
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilterStatus(state, action) {
      state.filterStatus = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      })
      .addCase(completeTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { setFilterStatus } = tasksSlice.actions;
export default tasksSlice.reducer;
