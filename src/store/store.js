// import { createStore, combineReducers } from 'redux';
// import { cartReducer } from './cartReducer';

// const rootReducer = combineReducers({
//   cart: cartReducer,
// });

// export const store = createStore(
//   rootReducer,
//   window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
// );

import { configureStore } from '@reduxjs/toolkit'
import { cartReducer } from './cartReducer'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  // Redux DevTools are enabled by default
})
