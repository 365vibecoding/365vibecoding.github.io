import styled from "styled-components"
import { type LucideIcon } from "lucide-react"
import type { ICurriculum } from "../types"
import { useEffect, useState } from "react"
import { curriculumList } from "../api/course_api"
import { useSelectedTopic } from "../zustand"

const Wrapper = styled.div`
    margin: 48px 12px;
`
const Title = styled.div`
    h1{
        font-size: 18px;
        font-weight: bold;
    }
    p{
        margin-top: 18px;
        line-height: 32px;
    }
`
const ItemWrapper = styled.div`
    margin-top: 32px;
    display: flex;
    flex-direction: column;
    gap: 12px;
`
export default function Curriculum(){
    const {selected_course_id, setCourse} = useSelectedTopic()
    const [items, setItem] = useState<ICurriculum[]>([])
    useEffect(() => {
        (async () => {
            const datas = await curriculumList()
            setItem(datas)
        })()
    },[])
    return(
        <Wrapper>
            <Title>
                <h1>추천 교육 과정</h1>
                <p>
                    풀스택 개발자를 목표로 공부하는 모든 분들을 위해 강의를 디자인하였습니다.
                    FreeCodeCamp 디자인과 NomadCode 강의 방식을 벤치마킹하여 작성하고 있습니다.
                    강의 개발에 도움을 주실분은 메일 주시면 참고하겠습니다.<br/>
                    "시작이 반이라는 말이 있습니다. 내일의 나를 위해 지금 시작하세요."
                </p>
            </Title>
            <ItemWrapper>
                {items.map((data,i) =>
                    (!selected_course_id || data.id !== selected_course_id) ? 
                    <CurriculumItem key={i} {...data} setCourse={setCourse} /> : null
                )}
            </ItemWrapper>
        </Wrapper>
    )
}
const CurriculumItemWrapper = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    gap: 48px;
    /* background: linear-gradient(to bottom, lightgray, darkgray); */
    background-color: lightgray;
    border: 2px solid black;
    padding: 18px;
    font-size: 16px;
    font-weight: 560;
    &:hover{
        background-color: black;
        color: whitesmoke;
    }
`
interface CurriculumItemProp{
    icon: LucideIcon
    title: string
    id: string
    setCourse:(id:string) => void
}
function CurriculumItem({title, icon : Icon, id, setCourse}:CurriculumItemProp){
    return(
        <CurriculumItemWrapper onClick={() => setCourse(id)}>
            <Icon size={30}/>
            <span>{title}</span>
        </CurriculumItemWrapper>
    )
}