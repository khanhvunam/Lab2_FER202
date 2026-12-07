import React, { useState } from "react";
import { Container, Row } from "react-bootstrap";
import Header from "./components/Header";
import movies from "./data/movies";
import MovieList from "./components/MovieList";
import Banner from "./components/Banner";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";
function App() {
  const [movieList, setMovieList] = useState(movies);

  const [tickets, setTickets] = useState([]);

  const handleAddTickets = (movie) => {
    const isExist = tickets.some((item) => item.id === movie.id);
    const ticket = tickets.find((item) => item.id === movie.id);
    if (
      movie.availableTickets <= 0
    ) {
      return;
    }
    if (isExist) {
      setTickets((prev) =>
        prev.map((item) =>
          item.id === movie.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        ),
      );
    } else {
      setTickets((prevTickets) => [
        ...prevTickets,
        {
          id: movie.id,
          name: movie.name,
          quantity: 1,
          price: movie.price,
          // availableTickets: movie.availableTickets,
        },
      ]);
    }
  };

  const ticketCount = tickets.reduce((acc, ticket) => {
    return acc + ticket.quantity;
  }, 0);

  return (
    <Container>
      <Row>
        <Header numberOfTickets={ticketCount} />
      </Row>
      <Row>
        <Banner />
      </Row>
      <Row>
        <MovieList movieList={movieList} handleAddTickets={handleAddTickets}/>
      </Row>
      <Row>
        <MyTickets tickets={tickets}/>
      </Row>
      <Row>
        <Footer />
      </Row>
    </Container>
  );
}

export default App;
