import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as authApi from '../../api/auth';
import { type AuthInfo, type RegisterData, type User } from '../../types/auth';

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: AuthInfo, { rejectWithValue }) => {
    try {
      await authApi.login(credentials);
      // После успешного входа получаем профиль пользователя
      const userProfile = await authApi.getUserProfile();
      return userProfile;
    } catch (error: unknown) {
      const err = error as {
        response?: {
          status?: number;
          data?: { message?: string }
        };
        message?: string;
      }
      // Получаем код ошибки из ответа
      const statusCode = err.response?.status;
      const errorMessage = err.response?.data?.message || err.message || 'Ошибка авторизации';
      
      // Возвращаем подробную информацию об ошибке
      return rejectWithValue({
        statusCode,
        message: errorMessage
      });
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (userData: RegisterData, { rejectWithValue }) => {
    try {
      await authApi.register(userData);
      // Не выполняем автоматический вход после регистрации
      return true; // Просто возвращаем успех, без данных пользователя
    } catch (error: unknown) {
      const err = error as {
        response?: {
          status?: number;
          data?: { message?: string }
        };
        message?: string;
      }

      // Возвращаем информацию об ошибке
      return rejectWithValue({
        statusCode: err.response?.status || 400,
        message: err.response?.data?.message || err.message || 'Ошибка при регистрации'
      });
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async () => {
    await authApi.logout();
    return;
  }
);

export const fetchUserProfile = createAsyncThunk(
  'auth/fetchUserProfile',
  async () => {
    const response = await authApi.getUserProfile();
    return response;
  }
);

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    resetAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка авторизации';
    });

    // Register
    builder.addCase(register.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(register.fulfilled, (state) => {
      state.loading = false;
      // После регистрации нужно выполнить вход отдельно
    });
    builder.addCase(register.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Ошибка при регистрации';
    });

    // Logout
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.isAuthenticated = false;
    });

    // Fetch User Profile
    builder.addCase(fetchUserProfile.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchUserProfile.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    });
    builder.addCase(fetchUserProfile.rejected, (state) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
    });
  }
});

export const { resetAuthError } = authSlice.actions;

export default authSlice.reducer;
