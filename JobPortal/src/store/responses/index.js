import { createSlice} from "@reduxjs/toolkit";

const initialState = {
  jobs: [],
  roadmaps: []
}

const responsesSlice = createSlice({
  name: "responses",
  initialState,
  reducers: {
    setResponses: (state, action) => {
      state.jobs = action.payload.jobs;
      state.roadmaps = action.payload.roadmaps;
    },
    clearResponses: (state) => {
      state.jobs = [];
      state.roadmaps = [];
    },
  },
});
export const { setResponses, clearResponses } = responsesSlice.actions;
export default responsesSlice.reducer;
