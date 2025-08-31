import { ADD_BOOK, TOGGLE_READ, EDIT_BOOK, DELETE_BOOK } from "./bookTypes";

export const addBook = (book) => ({
  type: ADD_BOOK,
  payload: book,
});

export const toggleRead = (id) => ({
  type: TOGGLE_READ,
  payload: id,
});

export const editBook = (id, updatedBook) => ({
  type: EDIT_BOOK,
  payload: { id, updatedBook },
});

export const deleteBook = (id) => ({
  type: DELETE_BOOK,
  payload: id,
});
