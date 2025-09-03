import { Container, Navbar, Nav } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <Navbar bg="primary" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <strong>Employee Management System</strong>
        </Navbar.Brand>

        <Nav className="ml-auto">
          <Nav.Link as={NavLink} to="/" className="nav-link">
            Employee
          </Nav.Link>

          <Nav.Link as={NavLink} to="/post" className="nav-link">
            Post Employee
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
