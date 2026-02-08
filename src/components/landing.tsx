import styled from "styled-components"
import { useAuthStore, useLearningStore } from "../zustand"
import { useEffect, useState } from "react"
import Login from "./login"
import Loading from "./loading"

const Wrapper = styled.div`
    width: 80%;
    margin-top: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
`
const Welcome = styled.div`
    font-size: 20px;
    font-weight: bold;
    display: flex;
    justify-content: center;
`
const SiteInfo = styled.p`
    font-size: 16px;
    line-height: 1.4em;
`
const SignIn = styled.div`
    display: flex;
    justify-content: center;
    background: linear-gradient(to bottom, #FFD54F, #FF8F00);
    border: 2px solid #ff9800;
    padding: 18px;
    font-size: 18px;
    font-weight: 552;
    cursor: pointer;
`
export default function Landing(){
    const {user, loading, initUser} = useAuthStore()
    const { loadFromFirestore } = useLearningStore()
    const [is_login_open, setLoginOpen] = useState(false)
    useEffect(() => {
        initUser();
        if(user){
            (async() => await loadFromFirestore(user.email))()
        }
    },[user])
    const closeLogin = () => {
        setLoginOpen(false);
        initUser();
    }
    return(
        <Wrapper>
            <Welcome>무료 코딩 캠프 커리큘럼에 오신 것을 환영합니다.</Welcome>
            <SiteInfo>이 곳은는 "FreeCodeCamp"를 벤치마킹하여 만들어진 한국인 대상 무료 코딩 교육 사이트 입니다.</SiteInfo>
            {
                loading ? <Loading /> :
                user ? null : 
                is_login_open ? <Login closeLogin={closeLogin}/> : 
                <SignIn onClick={() => setLoginOpen(true)}>진행 상황을 저장하려면 로그인하세요(무료).</SignIn>
            }
        </Wrapper>
    )
}