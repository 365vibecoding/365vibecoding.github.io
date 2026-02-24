import styled from "styled-components"
import Header from "./components/header"
import Landing from "./components/landing"
import { Learning } from "./components/learning"
import Curriculum from "./components/curriculum"
import { useSelectedTopic } from "./zustand"

const Wrapper = styled.div`
    margin: auto;
    width: 640px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    @media (max-width: 640px) {
        width: 100vw;
    }
`
const Footer = styled.div`
    padding-bottom: 12px;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    flex-direction: column;
    .refer{
        font-weight: 400;
    }
`
function App() {
  const {selected_topic} = useSelectedTopic()
  return (
      <Wrapper>
      <Header />
      {!selected_topic && <Landing /> }
      <Learning />
      {!selected_topic && <Curriculum />}
      <Footer>
        <p>Everyday Happy Coding With 365vibecoding! 😊</p>
        <p className="refer">※ 상단의 "Done ✓" 버튼을 클릭하시면 진행 상태가 저장됩니다.</p>
        </Footer>
      </Wrapper>
  )
}

export default App
