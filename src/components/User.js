import {  useState } from "react";

const User =(prop)=>{
    const[count, setcount]=useState(0)
    return(
        <div className="user-container">
            <h1>Count{count}</h1>
            <h1>Name:{prop.name} </h1>
            <h1>location:Pachore</h1>
            <h1>contact:hari@2323</h1>
        </div>
    )
}
export default User;