// store/slices/carSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { apiClient } from '@/shared/api/apiClient';
import { UpdateCar, Car } from '@/shared/types';

interface CarsState {
  cars: Car[];
  originalCars: Car[];
  loading: boolean;
  error: string | null;
  sortConfig: {
    field: 'year' | 'price' | null;
    order: 'asc' | 'desc';
  };
}

const initialState: CarsState = {
  cars: [],
  originalCars: [],
  loading: false,
  error: null,
  sortConfig: {
    field: null,
    order: 'asc'
  }
};

export const fetchCars = createAsyncThunk(
  'cars/fetchCars',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.getCars();
      return response;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const carSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    addCar: (state, action: PayloadAction<Omit<Car, 'id'>>) => {
      const newId = Math.max(...state.cars.map((car) => car.id), 0) + 1;
      const newCar: Car = {
        ...action.payload,
        id: newId
      };
      state.cars.push(newCar);
      state.originalCars.push(newCar);
    },

    updateCar: (state, action: PayloadAction<Car>) => {
      const index = state.cars.findIndex((car) => car.id === action.payload.id);
      if (index !== -1) {
        state.cars[index] = action.payload;

        const originalIndex = state.originalCars.findIndex(
          (car) => car.id === action.payload.id
        );
        if (originalIndex !== -1) {
          state.originalCars[originalIndex] = action.payload;
        }
      }
    },

    deleteCar: (state, action: PayloadAction<number>) => {
      state.cars = state.cars.filter((car) => car.id !== action.payload);
      state.originalCars = state.originalCars.filter(
        (car) => car.id !== action.payload
      );
    },

    sortCars: (
      state,
      action: PayloadAction<{ field: 'year' | 'price'; order?: 'asc' | 'desc' }>
    ) => {
      const { field, order } = action.payload;

      if (state.sortConfig.field === field) {
        state.sortConfig.order =
          state.sortConfig.order === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortConfig.field = field;
        state.sortConfig.order = order || 'asc';
      }

      state.cars.sort((a, b) => {
        let comparison = 0;

        if (field === 'year') {
          comparison = a.year - b.year;
        } else if (field === 'price') {
          comparison = a.price - b.price;
        }

        return state.sortConfig.order === 'asc' ? comparison : -comparison;
      });
    },

    resetSort: (state) => {
      state.cars = [...state.originalCars];
      state.sortConfig = {
        field: null,
        order: 'asc'
      };
    },

    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCars.fulfilled, (state, action: PayloadAction<Car[]>) => {
        state.loading = false;
        state.cars = action.payload;
        state.originalCars = action.payload;
      })
      .addCase(fetchCars.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { addCar, updateCar, deleteCar, sortCars, resetSort, clearError } =
  carSlice.actions;

export const selectAllCars = (state: { cars: CarsState }) => state.cars.cars;
export const selectCarsLoading = (state: { cars: CarsState }) =>
  state.cars.loading;
export const selectCarsError = (state: { cars: CarsState }) => state.cars.error;
export const selectSortConfig = (state: { cars: CarsState }) =>
  state.cars.sortConfig;

export default carSlice.reducer;
