import React from 'react'
import Card from '../Card/Card'
import "./Project.css"
import air from"../../assets/air.png"
import student from "../../assets/studentmanagement.png"
import quizapp from "../../assets/quiz.png"
import blog from "../../assets/bloging.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function Project(title,image) {
  useGSAP(()=>{
     gsap.from("#para",{
         y:100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:"#para",
            scroll:"body",
            scrub:2,
           
            start:"top 80%",
            end:"top 30%"
         }

      })
      gsap.from(".slider",{
         y:100,
         duration:1,
         opacity:0,
         scrollTrigger:{
            trigger:".slider",
            scroll:"body",
            scrub:2,
          
            start:"top 80%",
            end:"top 30%"
         }

      })

  })
  return (
    <>
    <div id="project">
        <h1 id="para">THIS IS MY PROJECT</h1>
<div className="slider">
<Card title="QUIZ-APPLICATION" image={quizapp}/>
<Card title="STUDENTS-MANAGEMENT" image={student}/>
<Card title="AIRLINE MANAGEMENT" image={air}/>
<Card title="BLOG-APPLICATION" image={blog}/>
</div>
    </div>

    </>
  )
}

export default Project