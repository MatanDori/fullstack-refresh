import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Employee } from '../../types/Employee';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEmployees } from '../../services/employeeService';

type EmployeesState = {
  items: Employee[];
  isLoading: boolean;
  error: string | null;
};

const initialState: EmployeesState = {
    items: [],
    isLoading: true,
    error: null
};

export const loadEmployees = createAsyncThunk(
  "employees/loadEmployees",
  async (_, { signal }) => {
    const employees = await fetchEmployees(signal);
    return employees;
  }
);

const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    setEmployees(state, action: PayloadAction<Employee[]>) {
    state.items = action.payload;
  },

  addEmployee(state, action: PayloadAction<Employee>) {
    state.items.push(action.payload);
  },

  deleteEmployee(state, action: PayloadAction<number>) {
    state.items = state.items.filter(employee => employee.id !== action.payload);
  },

  toggleEmployeeStatus(state, action: PayloadAction<number>) {
  const employee = state.items.find(employee => employee.id === action.payload);
  if (employee) {
    employee.isActive = !employee.isActive;
    }
    }
  },
  extraReducers: (builder) => {
  builder
    .addCase(loadEmployees.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    })
    .addCase(loadEmployees.fulfilled, (state, action) => {
      // Complete success logic
      state.items = action.payload;
      state.isLoading = false;
    })
    .addCase(loadEmployees.rejected, (state, action) => {
  if (action.meta.aborted) {
    return;
  }

  state.isLoading = false;
  state.error =
    action.error.message || "Failed to load employees";
});
}
});
export const {
  setEmployees,
  addEmployee,
  deleteEmployee,
  toggleEmployeeStatus
} = employeesSlice.actions;

export default employeesSlice.reducer;