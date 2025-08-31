import { ADD_BOOK, TOGGLE_READ, EDIT_BOOK, DELETE_BOOK } from "./bookTypes";

const initialState = [];

export default function bookReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_BOOK:
      return [...state, { ...action.payload, id: Date.now(), read: false }];

    case TOGGLE_READ:
      return state.map((book) =>
        book.id === action.payload ? { ...book, read: !book.read } : book
      );

    case EDIT_BOOK:
      return state.map((book) =>
        book.id === action.payload.id
          ? { ...book, ...action.payload.updatedBook }
          : book
      );

    case DELETE_BOOK:
      return state.filter((book) => book.id !== action.payload);

    default:
      return state;
  }
}
