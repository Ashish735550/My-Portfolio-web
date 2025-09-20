import React from 'react'
import "./About.css" 
import Card from '../Card/Card'
import javaf from "../../assets/javaf.png"
import java from "../../assets/java.png"
import springboot from "../../assets/spring.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function About() {
   useGSAP(()=>{
      gsap.from(".circle",{
         x:-100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".circle",
            scroll:"body",
            scrub:2,
           
            start:"top 50%",
            end:"top 30%"
         }

      })
      gsap.from(".line",{
         x:-100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".line",
            scroll:"body",
            scrub:2,
           
            start:"top 50%",
            end:"top 30%"
         }

      })
      gsap.from(".aboutdetails h1",{
         x:-100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".aboutdetails h1",
            scroll:"body",
            scrub:2,
        
            start:"top 50%",
            end:"top 30%"
         }

      })
      gsap.from(".aboutdetails ul",{
         y:100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".aboutdetails ul",
            scroll:"body",
            scrub:2,
            start:"top 50%",
            end:"top 30%"
         }

      })
       gsap.from(".rightabout",{
         y:100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".rightabout",
            scroll:"body",
            scrub:2,
            start:"top 50%",
            end:"top 30%"
         }

      })
      
   })
  return (
    <div id="about">
      <div className="leftabout">
<div className="circle-line">
  <div className="circle"></div>
  <div className="line"></div>
    <div className="circle"></div>
  <div className="line"></div>
    <div className="circle"></div>
</div>
<div className="aboutdetails">
  <div className="personaldetails">
    <h1>Personal Info</h1>
    <ul>
       <li>
      <span>NAME</span>: ASHISH YADAV
       </li>
       <li>
    <span>AGE</span>:22 YEARS
       </li>
       <li>
    <span>GENDER</span>:MALE
       </li>
       <li>
    <span>E-MALE</span>:YADAVASHISH56473@GMAIL.COM
       </li>
       <li>
        <span>LANGUAGE</span>:HINDI,ENGLISH
       </li>
    </ul>
  </div>
  <div className="education">
    <h1>Eduactions</h1>
    <ul>
       <li>
      <span>DEGREE</span>:BCA
       </li>
       <li>
    <span>BRANCH</span>:COMPUER APPLICATION
       </li>
       <li>
    <span>PERCENTAGE</span>:70%
       </li>
    </ul>
  </div>
  <div className="skiidetails">
    <h1>Skills</h1>
    <ul>
       <li>
      <span>JAVA FULL STACK DEVELOPER</span> 
       </li>
       <li>
    <span>FRONTEND</span>:HTML5,CSS3,JAVASCRIPT,REACT JS 
       </li>
       <li>
    <span>BACKEND</span>:SPRING BOOT ,RESTAPI, AND MYSQL
       </li>
    </ul>
  </div>
</div>
      </div>
      <div className="rightabout" >
    <Card title="JAVA FULL STACK " image={javaf}/>
     <Card title="JAVA" image={java}/>
      <Card title="Spring BOOT" image={springboot}/>
      </div>
    </div>

  )
}

export default About