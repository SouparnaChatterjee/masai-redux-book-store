import React from "react";
import { useDispatch } from "react-redux";
import {
  setAuthorFilter,
  setGenreFilter,
  setStatusFilter,
} from "../redux/filters/filterActions";
import { Input, Select, HStack } from "@chakra-ui/react";

function Filter() {
  const dispatch = useDispatch();

  return (
    <HStack>
      <Input
        placeholder="Filter by author"
        onChange={(e) => dispatch(setAuthorFilter(e.target.value))}
      />
      <Input
        placeholder="Filter by genre"
        onChange={(e) => dispatch(setGenreFilter(e.target.value))}
      />
      <Select
        onChange={(e) => dispatch(setStatusFilter(e.target.value))}
        defaultValue="all"
      >
        <option value="all">All</option>
        <option value="read">Read</option>
        <option value="unread">Unread</option>
      </Select>
    </HStack>
  );
}

export default Filter;
