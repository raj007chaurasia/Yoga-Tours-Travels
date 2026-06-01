import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_BASE_URL } from '../../config/api';

const API_URL = `${API_BASE_URL}/gallery`;

const parseApiError = (err) => {
  if (err.response && err.response.data) {
    return err.response.data.message || err.response.data.error || 'Something went wrong';
  }
  return err.message || 'Something went wrong';
};

// Fetch Gallery Items
export const fetchGalleryItems = createAsyncThunk(
  'gallery/fetchItems',
  async ({ page = 1, limit = 12, search = '', categoryId = '' } = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (search.trim()) params.set('search', search.trim());
      if (categoryId) params.set('categoryId', String(categoryId));

      const response = await fetch(`${API_URL}?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Failed to load gallery items');
      return data.data; // should return { items, pagination: { page, limit, total, totalPages } }
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

// Fetch Gallery Categories
export const fetchGalleryCategories = createAsyncThunk(
  'gallery/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/categories`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Failed to load categories');
      return data.data; // should return array of categories [{ id, name }]
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

// Upload Gallery Asset
export const uploadGalleryAsset = createAsyncThunk(
  'gallery/uploadAsset',
  async (formData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token || localStorage.getItem('yt_admin_token');
      const response = await fetch(`${API_URL}/save`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Upload failed');
      return data.data; // should return the saved asset
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

// Create Gallery Category
export const createGalleryCategory = createAsyncThunk(
  'gallery/createCategory',
  async ({ name }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token || localStorage.getItem('yt_admin_token');
      const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Failed to create category');
      return data.data; // should return the saved category
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

// Delete Gallery Asset
export const deleteGalleryAsset = createAsyncThunk(
  'gallery/deleteAsset',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token || localStorage.getItem('yt_admin_token');
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Delete failed');
      return Number(id); // Always return numeric id for consistent comparison
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

// Delete Gallery Category
export const deleteGalleryCategory = createAsyncThunk(
  'gallery/deleteCategory',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token || localStorage.getItem('yt_admin_token');
      const response = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || 'Failed to delete category');
      return Number(id); // Always return numeric id for consistent comparison
    } catch (err) {
      return rejectWithValue(parseApiError(err));
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  isLoading: false,
  isCategoriesLoading: false,
  isUploading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  },
};

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    clearGalleryError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch items
      .addCase(fetchGalleryItems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchGalleryItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchGalleryItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch categories
      .addCase(fetchGalleryCategories.pending, (state) => {
        state.isCategoriesLoading = true;
      })
      .addCase(fetchGalleryCategories.fulfilled, (state, action) => {
        state.isCategoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchGalleryCategories.rejected, (state, action) => {
        state.isCategoriesLoading = false;
        state.error = action.payload;
      })
      // Upload asset
      .addCase(uploadGalleryAsset.pending, (state) => {
        state.isUploading = true;
        state.error = null;
      })
      .addCase(uploadGalleryAsset.fulfilled, (state) => {
        state.isUploading = false;
      })
      .addCase(uploadGalleryAsset.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload;
      })
      // Create category
      .addCase(createGalleryCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createGalleryCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories.push(action.payload);
      })
      .addCase(createGalleryCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Delete asset
      .addCase(deleteGalleryAsset.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteGalleryAsset.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(item => item.id !== action.payload);
        state.pagination.total -= 1;
      })
      .addCase(deleteGalleryAsset.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Delete category
      .addCase(deleteGalleryCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteGalleryCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = state.categories.filter(cat => cat.id !== action.payload);
      })
      .addCase(deleteGalleryCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearGalleryError } = gallerySlice.actions;
export default gallerySlice.reducer;
