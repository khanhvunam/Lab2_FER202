import React from "react";
import MovieCard from "./MovieCard";
import { Container, Row, Col } from "react-bootstrap";

function MovieList({ movieList, handleAddTickets }) {
  return (
    <Container>
      <h4>NOW SHOWING</h4>
      <Row>
        {movieList.map((movie) => {
          return (
            <Col md={4}>
              <MovieCard movie={movie} handleAddTickets={handleAddTickets} />
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}

export default MovieList;
