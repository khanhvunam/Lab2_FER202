import React from "react";
import { Navbar, Container, Nav, Badge } from "react-bootstrap";
import { FaFilm } from "react-icons/fa";

function Header({ numberOfTickets }) {
  return (
    <div>
      <header className="site-header">
        <Navbar expand="lg">
          <Container fluid className="px-0">
            {/* <Navbar.Brand href="#home">
              <span className="logo-mark" aria-hidden="true">
                <img src="images/logo2.jpg" alt="logo" />
              </span>
              <span>Shop</span>
            </Navbar.Brand> */}

            <Navbar.Toggle aria-controls="shop-navbar-nav" />

            <Navbar.Collapse id="shop-navbar-nav">
              <Nav className="mx-auto mb-2 mb-lg-0">
                <Nav.Link href="#home">
                  <FaFilm /> Vu Nam Khanh_HE205101 CINEMA
                </Nav.Link>
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#movies">Movies</Nav.Link>
                <Nav.Link href="#nowShowing">Now Showing</Nav.Link>
                <Nav.Link href="#myTicket">My Ticket <Badge pill>{numberOfTickets}</Badge></Nav.Link>
              </Nav>

              {/* <Nav.Link
                className="cart-button"
                href="#cart"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <FaShoppingCart aria-hidden="true" />
                <Badge pill className="cart-count">
                  {cartCount}
                </Badge>
              </Nav.Link> */}
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </div>
  );
}

export default Header;
