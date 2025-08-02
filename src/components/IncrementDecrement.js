import React, { useState } from "react";
import './IncrementDecrement.css';
const IncrementDecrement=()=>{
    const[count,setCount]=useState(0);

return(
    <div className="counter-container">
        <button className='btn' onClick={()=>setCount(count-1)}>-</button>
        <span className="count">{count}</span>
        <button className="btn"onClick={()=>setCount(count+1)}>+</button>
    </div>
);
};
export default IncrementDecrement;