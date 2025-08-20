import Display from "./Button-display";
function Buttons({ handleChange }){
  let BTN=["c","DEL",".","/","7","8","9","*","4","5","6","+","1","2","3","-","0","="];
  return(
    <div className="button-field">

    <Display 
      buttons={BTN}  btnChange={handleChange} />
    </div>
  )
}

export default Buttons;