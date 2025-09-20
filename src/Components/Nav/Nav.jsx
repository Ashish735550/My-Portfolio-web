import React, { useRef } from 'react'
import "./Nav.css"
import {Link, link} from "react-scroll" 
import {useGSAP}from "@gsap/react"
import gsap from 'gsap'
function Nav() {
  let menu=useRef()
let mobile=useRef()
useGSAP(()=>{
  let t1=gsap.timeline()
t1.from("nav h1",{
  y:-100,
  duration:1,
  opacity:0
})
t1.from("nav ul li",{
  y:-100,
  duration:1,
  opacity:0,
  stagger:1
})
})
  return (
    <nav>
      <h1>PORTFOLIO</h1>  
      <ul className='desktopmenu'>
        <Link to="home"  activeClass='hello' spy={true}mooth={true} duration={500}><li>Home</li></Link>
        <Link to="about"activeClass='hello' spy={true}  smooth={true} duration={500}> <li>ABOUT</li></Link>
         <Link to="project"  activeClass='hello'spy={true} smooth={true} duration={500}><li>PROJECT</li></Link>
         <Link to="contact" activeClass='hello'spy={true}   smooth={true} duration={500}><li>CONTACT</li></Link>
      </ul>
      <div className="hamburger" ref={menu}onClick={()=>{
    mobile.current.classList.toggle("hellomobile")
     menu.current.classList.toggle("hellohamburger")
      }

      }>
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>
      <ul className='mobilemenu' ref={mobile}>
        <Link to="home"activeClass='hello'spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to="about" activeClass ='hello' spy={true} smooth={true} duration={500}> <li>ABOUT</li></Link>
         <Link to="project" activeClass='hello'spy={true}smooth={true} duration={500}><li>PROJECT</li></Link>
         <Link to="contact" activeClass='hello'spy={true}smooth={true} duration={500}><li>CONTACT</li></Link>
      </ul>
    </nav>
  )
}

export default Nav