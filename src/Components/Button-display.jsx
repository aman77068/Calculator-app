function Display({ buttons, btnChange }){
  return (
    <>
     {buttons.map((btns)=>(
        <button key={btns}  onClick={()=>btnChange(btns)} className=" btn1 "
>{btns}</button>
     ))}
    </>
   
  )
}

export default Display;
