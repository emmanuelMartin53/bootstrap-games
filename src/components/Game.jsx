import { Component } from "react";
import Btn from "./CustomBtn";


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

    const success = {
      backgroundColor: "green",
      color: "black"
    }

    // const danger = {
    //   backgroundColor: "red",
    //   borderRadius: "50px"
    // }

    // const primary = {
    //   backgroundColor: "blue",
    // }




    const result  = this.state.winner ? `bravo ${this.state.name}` :  `Raté`;

    const classColor = this.state.winner ? "alert-success" : "alert-danger"


    return (
    <div className="container">

      <div className={`alert ${classColor}`} role="alert">
      {result}
      </div>
      <button
        className="btn btn-primary"
        onClick={this.changeStatus}
        >
        Changer
      </button>

      <Btn
        btnStyle={success}
        handleClick={this.changeStatus}
      >
          Change Status
      </Btn>

      {/* Pour vérifier le fonctionnement sur le navigateur, aller sur l'onglet Components */}
    </div>
    )


  }
}

export default Resultat;
