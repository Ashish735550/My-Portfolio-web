import React from 'react'
import "./Home.css"
import Typewriter from "typewriter-effect";
import {useGSAP}from "@gsap/react"
import gsap from 'gsap'
import man from "../../assets/man.png"
function Home() {
  useGSAP(()=>{
    let tl1=gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
    })
tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })
    gsap.from("#righthome img",{
      x:200,
      duration:1,
      opacity:0
    })
  })
  return (
    <div id="home">
      <div id="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">ASHISH YADAV</div>
          <div className="line3">
           <Typewriter
          options={{
            strings: [
              "FRONTEND DEVELOPER",
              "JAVA DEVELOPER",
              "FULL STACK DEVELOPER"
            ],
            autoStart: true,
            loop: true,
            
          }}
        />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div id="righthome">
        <img src={man} alt="" />
      </div>
    </div>
    
  )
}

export default Home