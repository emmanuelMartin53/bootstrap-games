

const Btn = ({btnStyle, children, handleClick}) => {

  const customBtn = {
    backgroundColor: "grey",
    border: "none",
    fontSize: "19px",
    color: "#fff",
    padding: "15px 30px",
    textAlign: "center",
    textDecoation: "none",
    borderRadius: "7px",
    display: "block",
    margin: "5px auto"
  }

  return (
    <div>
      <button
        onClick={handleClick}
        style={{...customBtn, ...btnStyle}}
        >
          {children}
      </button>
    </div>
  )
}

export default Btn;
