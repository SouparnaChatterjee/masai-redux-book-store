import {
  SET_AUTHOR_FILTER,
  SET_GENRE_FILTER,
  SET_STATUS_FILTER,
} from "./filterTypes";

export const setAuthorFilter = (author) => ({
  type: SET_AUTHOR_FILTER,
  payload: author,
});

export const setGenreFilter = (genre) => ({
  type: SET_GENRE_FILTER,
  payload: genre,
});

export const setStatusFilter = (status) => ({
  type: SET_STATUS_FILTER,
  payload: status, // "all" | "read" | "unread"
});
