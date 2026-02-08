import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import styled from "styled-components"
import { readHTML } from "../api/course_api";
import type { ITopic } from "../types";

const Screen = styled.div`
    width: 100vw;
    height: 100vh;
    z-index: 999;
    position: absolute;
    top: 80px;
    left: -10px;
`;
const Wrapper = styled.div`
    margin: auto;
    width: 620px;
    min-height: 48vh;
    background-color: #FFFAF0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    @media (max-width: 640px) {
        /* margin-left: 8px;
        margin-right: 8px; */
        width: 100vw;
        /* min-width: 412px; */
    }
    /* overflow-y: auto; */
    /* ::-webkit-scrollbar {
        width: 4px;
        height: 4px;
    }
    ::-webkit-scrollbar-thumb {//스크롤 막대
        background: #888;
        border-radius: 4px;
    }
    ::-webkit-scrollbar-track {//스크롤 배경
        background: #f1f1f1;
    } */
`;
const Header = styled.div`
    padding: 12px 24px;
    width: 100%;
    background-color: darkgray;
    display: flex;
    justify-content: space-between;
    align-items: center;
`
const Title = styled.div`
    font-size: 24px;
    margin-left: 24px;
`
const Button = styled.div`
    padding: 4px 12px;
    border: 1px solid white;
    cursor: pointer;
`
const Content = styled.div`
    /* width: 100%; */
    font-size: 16px;
    line-height: 1.4em;
    display: flex;
    flex-direction: column;
    gap: 12px;
    h1{
        font-size: 22px;
    }
    h2{
        font-size: 20px;
    }
    .code{
        margin: 4px 12px;
        padding: 8px;
        /* width: 94%; */
        border: 1px solid black;
        background-color: #eee;
        padding: 4px 12px;
        border-radius: 4px;
    }
    .tab{
        margin-left: 8px;
    }
`
const Bottom = styled.div`
    padding: 12px 24px;
    width: 100%;
    background-color: darkgray;
    display: flex;
    justify-content: end;
    gap: 24px;
`
interface BoardProps{
    topic:ITopic
    onClose: () => void
    setComplete: () => void
}
export default function Board({topic, onClose, setComplete}:BoardProps){
    const [content, setContent] = useState("");

    useEffect(() => {
        (async() => {
            const data = await readHTML(`${topic.topic}`)
            // await readMD(`/md/${topic.topic}`)
            setContent(data)
        })();
    }, []);


    return(
        <Screen>
        <Wrapper>
            <Header>
                <Title>
                    {topic.title}
                </Title>
                <Button onClick={onClose}><X size={24} /></Button>
            </Header>
            <Content dangerouslySetInnerHTML={{ __html: content }} />
            <Bottom>
                <Button onClick={setComplete}><Check size={24} /></Button>
                {/* <Button><ArrowRight size={24} /></Button> */}
            </Bottom>
        </Wrapper>
        </Screen>
    )
}
