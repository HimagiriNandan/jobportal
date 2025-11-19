import { configureStore } from '@reduxjs/toolkit';
import userReducer from './user/index';
import questionsReducer from './questions/index';
import responseReducer from './responses/index';

const store = configureStore({
  reducer: {
    user: userReducer,
    questions: questionsReducer,
    responses:responseReducer,
  },
});

export default store;