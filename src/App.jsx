import { Component } from 'react';
import Welcome from './components/Welcome';
import Template from './components/Template';
import Buttons from './components/Buttons';


// import Resultat from './components/Game';
// import Btn from './components/CustomBtn';




function App() {

  // const sayHello = () => {
  //   alert("hello World")
  // }

  return (
    <>
      {/*  <Resultat />
        <Btn
        btnStyle={{backgroundColor: "yellow", color:"blue"}}
        handleClick={sayHello}
        >
          Say hello
        </Btn>*/}
      <Template />
      <Welcome />
      <Buttons />

    </>
  )
}

export default App
