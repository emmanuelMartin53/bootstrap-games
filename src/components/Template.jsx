import { Navbar, Container, Nav, NavDropdown } from "react-bootstrap";


const Template = () => {
  return (
    <Navbar
        bg="dark"
        variant="dark"
        expand="sm"
    >
      <Container>
        {console.log(Navbar.Brand)}
        <Navbar.Brand href="#home">
          <img
            src="/logo.png"
            alt='logo react'
            width="30px"
            height="30px"
            className='d-inline-block align-top'
            />
            {' '}
          Formation React
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  )
}

export default Template;
