import React from "react";
import { Card, Button } from "react-bootstrap";

function MovieCard({ movie, handleAddTickets }) {
  return (
    <div>
      <Card>
        <Card.Img
          src={movie.image}
          style={{ width: 200, display: "flex", alignContent: "center" }}
        />

        <Card.Title>{movie.name}</Card.Title>
        <Card.Body>
          <Card.Text>{movie.availableTickets === 0 ? "OUT OF STOCK" : "AVAILABLE"}</Card.Text>
          <Card.Text>{movie.price.toLocaleString("vi-VN")} VND</Card.Text>
          <Button onClick={() => handleAddTickets(movie)}>Buy Ticket</Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default MovieCard;
