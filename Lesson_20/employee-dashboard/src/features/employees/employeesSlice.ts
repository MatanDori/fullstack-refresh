import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Employee } from "../../types/Employee";
import type { EmployeeFormData } from "../../types/EmployeeFormData";
import {
  fetchEmployees,
  createEmployee,
  deleteEmployee as deleteEmployeeApi,
  updateEmployeeStatus
} from "../../services/employeeService";

// State type

type EmployeesState = {
  items: Employee[];
  isLoading: boolean;
  error: string | null;
};

// Initial state

const initialState: EmployeesState = {
  items: [],
  isLoading: true,
  error: null
};

// Async Thunks

export const loadEmployees = createAsyncThunk(
  "employees/loadEmployees",
  async (_, { signal }) => {
    const employees = await fetchEmployees(signal);
    return employees;
  }
);

export const addEmployeeAsync = createAsyncThunk(
  "employees/addEmployee",
  async (data: EmployeeFormData) => {
    const employee = await createEmployee(data);
    return employee;
  }
);

export const deleteEmployeeAsync = createAsyncThunk(
  "employees/deleteEmployee",
  async (id: number) => {
    await deleteEmployeeApi(id);
    return id;
  }
);

export const updateEmployeeAsync = createAsyncThunk(
  "employees/updateEmployeeStatus",
  async ({ id, isActive }: { id: number; isActive: boolean }) => {
    const employee = await updateEmployeeStatus(id, isActive);
    return employee;
  }
);

// Employees Slice

const employeesSlice = createSlice({
  name: "employees",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Load employees

      .addCase(loadEmployees.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(loadEmployees.fulfilled, (state, action) => {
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
      })

      // Add employee

      .addCase(addEmployeeAsync.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Delete employee

      .addCase(deleteEmployeeAsync.fulfilled, (state, action) => {
        state.items = state.items.filter(
          employee => employee.id !== action.payload
        );
      })

      // Update employee status

      .addCase(updateEmployeeAsync.fulfilled, (state, action) => {
        state.items = state.items.map(employee =>
          employee.id === action.payload.id
            ? action.payload
            : employee
        );
      });
  }
});

export default employeesSlice.reducer;