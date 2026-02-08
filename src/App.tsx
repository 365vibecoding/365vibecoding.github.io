import styled from "styled-components"
import Header from "./components/header"
import Landing from "./components/landing"
import { useState } from "react"
import { Learning } from "./components/learning"
import Curriculum from "./components/curriculum"

const Wrapper = styled.div`
    margin: auto;
    width: 640px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    @media (max-width: 640px) {
        width: 100vw;
        /* margin-left: 8px;
        margin-right: 8px; */
        /* min-width: 412px; */
    }
`
function App() {
  const [course_id, setCourse] = useState<string | undefined>()
  return (
    <Wrapper>
    <Header setCourse={setCourse} />
    { course_id ?
      <Learning course_id={course_id}/> :
      <Landing />
    }
    <Curriculum course_id={course_id} setCourse={(id:string) => setCourse(id)}/>
    </Wrapper>
  )
}

export default App
