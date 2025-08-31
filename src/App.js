import React from "react";
import { Container, Heading, VStack } from "@chakra-ui/react";
import BookForm from "./components/BookForm";
import Filter from "./components/Filter";
import BookList from "./components/BookList";

function App() {
  return (
    <Container maxW="container.md" py={6}>
      <VStack spacing={6}>
        <Heading>📚 Redux Bookstore</Heading>
        <BookForm />
        <Filter />
        <BookList />
      </VStack>
    </Container>
  );
}

export default App;
