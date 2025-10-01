import { Component } from "react";
// import Btn from "./CustomBtn";
import { Alert, Button} from "react-bootstrap";


class Resultat extends Component {

  state = {
    name: "Mario",
    winner: false
  }


  changeStatus = () => {
    this.setState({
      winner: !this.state.winner
    })
  }


  render() {

    // const success = {
    //   backgroundColor: "blue",
    //   color: "white"
    // }

    // const danger = {
    //   backgroundColor: "red",
    //   borderRadius: "50px"
    // }

    // const primary = {
    //   backgroundColor: "blue",
    // }




    const result  = this.state.winner ? `Bravo ${this.state.name}` :  `Raté`;

    const classColor = this.state.winner ? "success" : "danger"


    return (
      <>
        <Alert
          variant={classColor}
          className="text-center"
          role="alert"
        >
        {result}
        </Alert>

        {/* <button
          className="btn btn-primary"
          onClick={this.changeStatus}
          >
          Changer
        </button> */}


        <Button
          variant="success"
          onClick={this.changeStatus}
          style={{display: "block", margin:"10px auto", padding:"15px 30px"}}
        >
            Change Status
        </Button>


        {/* Pour vérifier le fonctionnement sur le navigateur, aller sur l'onglet Components */}
      </>
    )


  }
}

export default Resultat;
