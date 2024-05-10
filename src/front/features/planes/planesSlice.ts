import {
  ActionReducerMapBuilder,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import type { RootState } from '../../store';
import { Loading } from '../../types/loading';
import { PlaneModel } from '../../types/planes';
import { getPlaneModels } from '../../api/planes';

// Define a type for the slice state
interface UserPlanesState {
  userPlanes: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    list: Record<string, any>[] | null;
    loading: Loading;
    error: AxiosError | null;
  };
  models: {
    loading: Loading;
    error: AxiosError | null;
    list: PlaneModel[] | null;
  };
}

// Define the initial state using that type
const initialState: UserPlanesState = {
  userPlanes: {
    list: null,
    loading: 'idle',
    error: null,
  },

  models: {
    loading: 'idle',
    error: null,
    list: null,
  },
};

export const fetchPlaneModels = createAsyncThunk(
  'planes/fetchPlaneModels',
  async () => {
    try {
      const response = await getPlaneModels();
      return response.data;
    } catch (error) {
      return error as AxiosError;
    }
  }
);

export const planesSlice = createSlice({
  name: 'planes',
  initialState,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<UserPlanesState>) => {
    // builder.addCase(fetchUserPlanes.rejected, (state, { payload }) => {
    //   state.userPlanes.loading = "error";
    //   state.userPlanes.error = payload as AxiosError;
    // }),
    //   builder.addCase(fetchUserPlanes.fulfilled, (state, action) => {
    //     state.userPlanes.list = action.payload;
    //     state.userPlanes.loading = "finished";
    //   }),
    builder.addCase(fetchPlaneModels.rejected, (state, { payload }) => {
      state.models.loading = 'error';
      state.models.error = payload as AxiosError;
    }),
      builder.addCase(fetchPlaneModels.fulfilled, (state, action) => {
        state.models.list = action.payload as PlaneModel[];
        state.models.loading = 'finished';
      });
  },
});

export const selectUserPlanes = (state: RootState) => state.planes.userPlanes;
export const selectPlaneModels = (state: RootState) => state.planes.models;

export default planesSlice.reducer;
