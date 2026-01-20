import "../../index.css"
import { memo } from "react"

const Input = memo (function InputWrapper({value, setValue, placeholder, type}){
  
   const handleChange = (e) => {
        setValue(e.target.value);
        
    };
    return(
      <input className="input" type={type??"text"} placeholder={placeholder} value={value} onChange={handleChange}></input>
    )

  })

export default Input