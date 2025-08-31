import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/books/bookActions";
import { Input, Button, HStack } from "@chakra-ui/react";

function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (title && author && genre) {
      dispatch(addBook({ title, author, genre }));
      setTitle("");
      setAuthor("");
      setGenre("");
    }
  };

  return (
    <HStack>
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <Input
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <Button colorScheme="teal" onClick={handleSubmit}>
        Add
      </Button>
    </HStack>
  );
}

export default BookForm;
