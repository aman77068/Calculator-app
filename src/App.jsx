
import './App.css'
import Buttons from './Components/Buttons';
import Inputs from './Components/input';
import {useState} from 'react';
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [calValue, setCalValue] = useState("");
  
  const handleButtonClick = (value) => {
    if (value=== "c"){
      setCalValue("");
    }
    else if(value==="="){
      const result = eval(calValue);
      setCalValue(result.toString());
    }
    else if(value==="DEL"){
      setCalValue(calValue.slice(0, -1));
    }
  
    else{
      const newValue = calValue + value;
      setCalValue(newValue);
    }

  }

  return (
    <div className="calc">
      <h1 className="fs-3 mb-3 text-center"> Calculator</h1>
      <Inputs  displayVal={calValue}/>
      <Buttons  handleChange={handleButtonClick}/>
    </div>
  )
}

export default App;
