import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isAuthModalOpen: boolean;
  isTrailerModalOpen: boolean;
  trailerYoutubeId: string | null;
}

const initialState: UiState = {
  isAuthModalOpen: false,
  isTrailerModalOpen: false,
  trailerYoutubeId: null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleAuthModal: (state) => {
      state.isAuthModalOpen = !state.isAuthModalOpen;
    },
    toggleTrailerModal: (state, action: PayloadAction<string | null>) => {
      state.isTrailerModalOpen = !state.isTrailerModalOpen;
      state.trailerYoutubeId = action.payload;
    }
  }
});

export const { toggleAuthModal, toggleTrailerModal } = uiSlice.actions;

export default uiSlice.reducer;
