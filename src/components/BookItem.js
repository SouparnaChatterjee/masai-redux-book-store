import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  toggleRead,
  deleteBook,
  editBook,
} from "../redux/books/bookActions";
import {
  Box,
  HStack,
  VStack,
  Text,
  Button,
  Input,
} from "@chakra-ui/react";

function BookItem({ book }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [updated, setUpdated] = useState({
    title: book.title,
    author: book.author,
    genre: book.genre,
  });

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editBook(book.id, updated));
    }
    setIsEditing(!isEditing);
  };

  return (
    <Box borderWidth="1px" borderRadius="md" p={3} w="100%">
      {isEditing ? (
        <VStack align="start">
          <Input
            value={updated.title}
            onChange={(e) => setUpdated({ ...updated, title: e.target.value })}
          />
          <Input
            value={updated.author}
            onChange={(e) => setUpdated({ ...updated, author: e.target.value })}
          />
          <Input
            value={updated.genre}
            onChange={(e) => setUpdated({ ...updated, genre: e.target.value })}
          />
        </VStack>
      ) : (
        <VStack align="start">
          <Text fontWeight="bold">{book.title}</Text>
          <Text>Author: {book.author}</Text>
          <Text>Genre: {book.genre}</Text>
          <Text>Status: {book.read ? "✅ Read" : "❌ Unread"}</Text>
        </VStack>
      )}

      <HStack mt={2}>
        <Button size="sm" onClick={() => dispatch(toggleRead(book.id))}>
          {book.read ? "Mark Unread" : "Mark Read"}
        </Button>
        <Button size="sm" onClick={handleEdit}>
          {isEditing ? "Save" : "Edit"}
        </Button>
        <Button
          size="sm"
          colorScheme="red"
          onClick={() => dispatch(deleteBook(book.id))}
        >
          Delete
        </Button>
      </HStack>
    </Box>
  );
}

export default BookItem;
