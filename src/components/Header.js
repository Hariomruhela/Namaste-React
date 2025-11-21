import { useState } from "react";
import { Logo } from "../utils/constants";
import {Link} from "react-router"
const Header=()=>{
    const [btnName,setBtnName]=useState("Login")

    return(
        <div className="flex justify-between bg-pink-100">
            
            <div className="w-30 h-20">
                <img src={Logo}/>
            </div>
            <div >
                <ul className="flex my-5 p-4">
                    <li className="px-4" ><Link to="/">Home</Link></li>
                    <li className="px-4"><Link to="/about">About Us</Link></li>
                    <li className="px-4"><Link to="/contact">Contact Us</Link></li>
                    <li className="px-4">Cart</li>
                    <button className="px-4" onClick={()=>{
                     btnName==="Login"?setBtnName("Logout"):setBtnName("Login")
                    }}>{btnName}</button>
                </ul>
                
            </div>

        </div>
    )
}


export default Header;