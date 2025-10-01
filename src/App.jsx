import { Component } from 'react';
// import Welcome from './components/Welcome';
// import Template from './components/Template';
// import Buttons from './components/Buttons';
import { Container, Button } from 'react-bootstrap';

import Resultat from './components/Game';





function App() {



  const customBtn = {
    // backgroundColor: "grey",
    border: "none",
    fontSize: "19px",
    color: "#fff",
    padding: "15px 30px",
    textAlign: "center",
    textDecoration: "none",
    borderRadius: "7px",
    display: "block",
    margin: "10px auto"
  }

  const sayHello = () => {
    alert("hello World")
  }

  return (
    <Container>
       <Resultat />
        <Button
          onClick={sayHello}
          variant='warning'
          style={customBtn}
          // style={{display: "block", margin: "10px auto",  padding: "15px 30px", }}
        >Say Hello</Button>

      {/* <Template />
      <Welcome />
      <Buttons /> */}

    </Container>
  )
}

export default App
