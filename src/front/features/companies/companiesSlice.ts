import { base } from '@/front/api/base';
import { RootState } from '@/front/store';
import { Company } from '@/front/types/companies';
import {
  ActionReducerMapBuilder,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';

// Define a type for the slice state
interface CompaniesState {
  list: Company[] | null;
  loading: 'idle' | 'loading' | 'finished' | 'error';
}

// Define the initial state using that type
const initialState: CompaniesState = {
  list: null,
  loading: 'idle',
};

// ASYNC
export const fetchCompanies = createAsyncThunk(
  'companies/fetchCompanies',
  async () => {
    const response = await base.get('/companies/v1/companies');
    return response.data;
  }
);

export const companiesSlice = createSlice({
  name: 'companies',
  initialState,
  reducers: {},
  extraReducers: (builder: ActionReducerMapBuilder<CompaniesState>) => {
    (builder.addCase(fetchCompanies.rejected, (state) => {
      state.loading = 'error';
    }),
      builder.addCase(fetchCompanies.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = 'finished';
      }));
  },
});

export const selectAllCompanies = (state: RootState) => state.companies;

export default companiesSlice.reducer;
