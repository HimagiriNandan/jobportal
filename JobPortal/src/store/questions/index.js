import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  questions: [],
}

const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    setQuestion: (state, action) => {
      state.questions = action.payload;
    },
    clearQuestions: (state) => {
      state.questions = [];
    },
  },
});

export const {setQuestion, clearQuestions} = questionsSlice.actions;
export default questionsSlice.reducer;