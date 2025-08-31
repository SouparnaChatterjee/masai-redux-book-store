import { createStore, combineReducers } from "redux";
import bookReducer from "./books/bookReducer";
import filterReducer from "./filters/filterReducer";

const rootReducer = combineReducers({
  books: bookReducer,
  filters: filterReducer,
});

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
