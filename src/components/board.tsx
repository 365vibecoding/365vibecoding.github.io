import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import styled from "styled-components"
import { readHTML } from "../api/course_api";
import { useSelectedTopic } from "../zustand";

const Screen = styled.div`
    width: 100vw;
`;
const Wrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    background-color: #F5F6F7
`;
const Header = styled.div`
    width: 100%;
    padding-bottom: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 24px;
    border-bottom: 2px solid darkgray;
`;
const Title = styled.div`
    font-size: 22px;
`;
const Button = styled.div`
    font-size: 14px;
    padding: 4px 8px;
    border: 1px solid darkgray;
    cursor: pointer;
    display: flex;
    gap: 4px;
`;
const Content = styled.div`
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
        border: 1px solid black;
        background-color: #eee;
        padding: 4px 12px;
        border-radius: 4px;
    }
    .tab{
        margin-left: 8px;
    }
`;
interface BoardProps{
    setComplete: () => void
}
export default function Board({setComplete}:BoardProps){
    const {selected_topic, setTopic} = useSelectedTopic()
    const [content, setContent] = useState("");
    useEffect(() => {
        (async() => {
            const data = await readHTML(`${selected_topic?.topic}`)
            /* const data = await fetch('/test.html').then(res => res.text()); */
            // await readMD(`/md/${topic.topic}`)
            setContent(data)
        })();
    }, []);
    return(
        <Screen>
        <Wrapper>
            <Header>
                <Title>
                    {selected_topic?.title}
                </Title>
                <Button onClick={setComplete}>Done<Check size={20} /></Button>
                <Button onClick={() => setTopic(null)}>Close<X size={20} /></Button>
            </Header>
            <Content dangerouslySetInnerHTML={{ __html: content }} />
        </Wrapper>
        </Screen>
    )
}
