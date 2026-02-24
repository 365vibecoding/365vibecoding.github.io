import { Laptop, type LucideIcon } from "lucide-react"
import { useEffect, useState } from "react";
import styled from "styled-components"
import type { ICourse, ILearningStatus, ITopic } from "../types";
import { courseList } from "../api/course_api";
import Course from "./course";
import { useLearningStore, useSelectedTopic } from "../zustand";
import Board from "./board";
import { auth } from "../firebase";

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
export function Learning(){
    const {selected_course_id, selected_module_id, selected_topic} = useSelectedTopic()
    const [data, setData] = useState<ICourse|null>(null)
    const {learning_status, updateStatus} = useLearningStore()
    const completeStatus = () => {
        //학습 상태 완료 처리
        if(!selected_topic) return;
        if(!auth.currentUser || !auth.currentUser.email) return;
        const new_status: ILearningStatus = {
            course_id: selected_course_id ?? "",
            module_id: selected_module_id ?? "",
            topic_id: selected_topic.id ?? "",
            is_completed: true,
            count: 1
        }
        //기존에 있는 경우 해당 상태의 카운터 가져오기
        const _topic = findStatus(selected_topic)
        if(_topic){
            new_status.count = (_topic.count ?? 0) + 1
        }
        console.log(_topic, new_status)
        updateStatus(auth.currentUser.email, new_status)
    }
    const findStatus = (topic:ITopic|null) => {
        if(!topic) return null
        const exists = learning_status.filter(item => 
            item.course_id === selected_course_id &&
            item.module_id === selected_module_id &&
            item.topic_id === topic.id &&
            item.is_completed
        )
        if(exists.length <= 0) return null
        return exists[0]
    }
    useEffect(() => {
        if(selected_course_id){
            (async () => {
                const datas = await courseList(`/course_${selected_course_id}.json`)
                // console.log(datas)
                setData(datas)
            })();
        }
    },[selected_course_id])
    if(!selected_course_id || !data) return null;
    return(<>
    {selected_topic ? 
        <Board setComplete={completeStatus}/> :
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
                        <Course key={i} num={i+1} id={selected_course_id} module={module}/>
                    ))}
                </LearningCourse>
            </LearningWrapper>
        </Wrapper>
    }
    </>)
}
interface IConProp{
    icon: LucideIcon
}
function CourseICon({icon:Icon} : IConProp){
    return <Icon size={112} />
}