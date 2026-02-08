import { ChevronDown as Opened,
  ChevronRight as UnOpened,
  Square as UnChecked,
  SquareCheck as Checked } from 'lucide-react';
import { useState } from 'react';
import styled from 'styled-components';
import type { ILearningStatus, IModule, ITopic } from '../types';
import Board from './board';
import { useLearningStore } from '../zustand';
import { auth } from '../firebase';

const Container = styled.div`
  position: relative;
  max-width: 600px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  color: #1b1b32;
`;
const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  border-bottom: 1px solid #d0d0d5;
`;
const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 500;
`;
const HtmlIcon = styled.div`
  background-color: #0a0a23;
  color: white;
  padding: 2px 4px;
  border-radius: 2px;
  font-weight: bold;
  font-size: 12px;
`;
const SelectionButton = styled.div`
  cursor: pointer;
`
const ItemList = styled.div`
  margin-top: 12px;
  margin-left: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const ItemRow = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 460;
`;
const Badge = styled.span<{$type:number}>`
  position: absolute;
  right: 20px;
  font-size: 12px;
  padding: 1px 4px;
  border: 1px solid;
  margin-left: 6px;
  cursor: pointer;
  ${({ $type }) => {
    switch ($type) {//공부전, 1회공부, 2회공부, 이상...
      case 0: return 'color: gray; border-color: darkgray;';
      case 1: return 'color: darkred; border-color: red;';
      case 2: return 'color: tomato; border-color: orange;';
      default: return 'color: darkgreen; border-color: green;';
    }
  }}
`;
const StepCount = styled.span`
  font-size: 13px;
  color: #4a4a4a;
`;
interface ICourseProps{
  id: string,
  module:IModule
}
export default function Course({id, module}:ICourseProps){
  const [is_section_open, setIsSectionOpen] = useState(true)
  const [selected_topic, setTopic] = useState<ITopic|null>(null)
  const {learning_status, updateStatus} = useLearningStore()
  const completeStatus = (topic:ITopic) => {
    //학습 상태 완료 처리
    if(!auth.currentUser || !auth.currentUser.email) return;
    const new_status: ILearningStatus = {
      course_id: id,
      module_id: module.id,
      topic_id: topic.id,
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
      item.course_id === id &&
      item.module_id === module.id &&
      item.topic_id === topic.id &&
      item.is_completed
    )
    if(exists.length <= 0) return null
    return exists[0]
  }
  const completedCount = () => {
    const _status = learning_status.filter(item => 
      item.course_id === id &&
      item.module_id === module.id &&
      item.is_completed
    )
    return _status.length
  }
  return (
    <>
    <Container>
      {/* 최상위 HTML 헤더 */}
      <Header>
        <TitleWrapper>
          {completedCount() === module.topics.length ?
            <Checked size={18} color="#666" /> :
            <UnChecked size={18} color="#666" />
          }
          <HtmlIcon>5</HtmlIcon>
          {module.title}
        </TitleWrapper>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StepCount>{completedCount()} of {module.topics.length} steps complete</StepCount>
          <SelectionButton onClick={() => setIsSectionOpen(!is_section_open)}>
          {is_section_open ? <Opened size={20} /> : <UnOpened size={20} />}
          </SelectionButton>
        </div>
      </Header>
      {/* Course Modules */}
      {is_section_open &&
          <ItemList>
            {module.topics.map((topic,i) => (
                <ItemRow key={i}>
                  { findStatus(topic) ?
                    <Checked size={16} color="#666" /> :
                    <UnChecked size={16} color="#666" /> }
                  {topic.title}
                  <Badge $type={0} onClick={()=>setTopic(topic)}>공부하기</Badge>
                </ItemRow>
            ))}
          </ItemList>
      }
    </Container>
    {selected_topic && 
    <Board topic={selected_topic} onClose={() => setTopic(null)} setComplete={() => completeStatus(selected_topic)}/>}
    </>
  )
}
/* <Badge $type="Workshop">Workshop</Badge> */
