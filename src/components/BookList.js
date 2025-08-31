import React from "react";
import { useSelector } from "react-redux";
import { VStack, Text } from "@chakra-ui/react";
import BookItem from "./BookItem";

function BookList() {
  const books = useSelector((state) => state.books);
  const { author, genre, status } = useSelector((state) => state.filters);

  const filteredBooks = books.filter((book) => {
    const matchesAuthor = author
      ? book.author.toLowerCase().includes(author.toLowerCase())
      : true;
    const matchesGenre = genre
      ? book.genre.toLowerCase().includes(genre.toLowerCase())
      : true;
    const matchesStatus =
      status === "all" ||
      (status === "read" && book.read) ||
      (status === "unread" && !book.read);

    return matchesAuthor && matchesGenre && matchesStatus;
  });

  if (filteredBooks.length === 0) {
    return <Text>No books found</Text>;
  }

  return (
    <VStack spacing={3} w="100%">
      {filteredBooks.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </VStack>
  );
}

export default BookList;
