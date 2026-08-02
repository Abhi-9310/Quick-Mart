import React from 'react'
import "./Navbar.css"
import logo from "../../assets/nav-logo.png"
import carticon from "../../assets/cart_icon.png"
import { useState } from 'react'
const Navbar = () => {
    const [menu,setMenu]= useState('HOME')
    return (
        <div className="navbar">
            <div className="nav-logo">
                <img src={logo} alt="logo" height="60px" />
                <p>Quick-Mart</p>
            </div>
            <ul className="nav-menu">
                <li onClick={() => setMenu('HOME')}>HOME {menu === 'HOME' ? <hr/>:<></>}</li>
                <li onClick={() => setMenu('MEN')}>MEN {menu === 'MEN' ? <hr/>:<></>}</li>
                <li onClick={() => setMenu('WOMEN')}>WOMEN {menu === 'WOMEN' ? <hr/>:<></>}</li>
                <li onClick={() => setMenu('ABOUT')}>ABOUT {menu === 'ABOUT' ? <hr/>:<></>}</li>
            </ul>
            <div className="nav-login-cart">
                <button>Login</button>
                <button>Cart</button>
                <img src={carticon} alt="Cart" height="30px" />
                <div className="nav-cart-login-count">0</div>
            </div>
        </div>
    )
}
export default Navbar;