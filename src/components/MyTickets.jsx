import { Table } from "react-bootstrap";

function MyTickets({ tickets }) {
  return (
    <div>
      {tickets.length > 0 ? (<Table>
        <thead>
          <tr>
            <th>Movie Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => {
            const total = ticket.quantity * ticket.price;
            return (
              <tr>
                <td>{ticket.name}</td>
                <td>{ticket.quantity}</td>
                <td>{ticket.price}</td>
                <td>{total}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>) : (<div>There is no information.</div>)}
    </div>
  );
}

export default MyTickets;
