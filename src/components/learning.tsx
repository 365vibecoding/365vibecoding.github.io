import { Laptop, type LucideIcon } from "lucide-react"
import { useEffect, useState } from "react";
import styled from "styled-components"
import type { ICourse } from "../types";
import { courseList } from "../api/course_api";
import Course from "./course";

const Wrapper = styled.div`
    width: 92%;
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
`;
const Avata = styled.div`
    display: flex;
`
const Title = styled.div`
    font-size: 28px;
    font-weight: 600;
    display: flex;
`
const Description = styled.div`
    width: 80%;
    line-height: 24px;
    font-size: 16px;
`
const LearningWrapper = styled.div`
    margin-top: 12px;
    width: 90%;
    font-size: 24px;
    font-weight: bold;
    display: flex;
    flex-direction: column;
    align-items: center;
`
const LearningCourse = styled.div`
    margin-top: 12px;
    width: 100%;
    padding: 12px 8px;
    border: 2px solid darkgray;
    display: flex;
    flex-direction: column;
    gap: 18px;
`
interface CourseProp{
    course_id: string
}
export function Learning({course_id}:CourseProp){
    const [data, setData] = useState<ICourse|null>(null)
    useEffect(() => {
        (async () => {
            const datas = await courseList(`/course_${course_id}.json`)
            // console.log(datas)
            setData(datas)
        })();
    },[course_id])
    if(!data) return null;
    return(<>
        <Wrapper>
            <Avata>
            { data.icon ? <CourseICon icon={data.icon}/> : <Laptop size={112}/> }
            </Avata>
            <Title>{data.title}</Title>
            <Description>{data.description}</Description>
            <LearningWrapper>
                <span>학습 코스</span>
                <LearningCourse>
                    {data.modules.map((module,i) => (
                        <Course key={i} id={course_id} module={module}/>
                    ))}
                </LearningCourse>
            </LearningWrapper>
        </Wrapper>
    </>)
}
interface IConProp{
    icon: LucideIcon
}
function CourseICon({icon:Icon} : IConProp){
    return <Icon size={112} />
}