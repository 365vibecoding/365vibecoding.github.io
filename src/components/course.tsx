import { ChevronDown as Opened,
  ChevronRight as UnOpened,
  Square as UnChecked,
  SquareCheck as Checked } from 'lucide-react';
import { useState } from 'react';
import styled from 'styled-components';
import type { IModule, ITopic } from '../types';
import { useLearningStore, useSelectedTopic } from '../zustand';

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
  num: number,
  id: string,
  module:IModule
}
export default function Course({num, id, module}:ICourseProps){
  const {selected_course_id, setTopic, setModule} = useSelectedTopic()
  const [is_section_open, setIsSectionOpen] = useState(true)
  const {learning_status} = useLearningStore()
  const setModuleTopic = (topic: ITopic) => {
    setTopic(topic)
    setModule(module.id)
  }
  const findStatus = (topic:ITopic|null) => {
      if(!topic) return null
      const exists = learning_status.filter(item => 
          item.course_id === selected_course_id &&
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
        {/* Module Title */}
        <Header>
          <TitleWrapper>
            {completedCount() === module.topics.length ?
              <Checked size={18} color="#666" /> :
              <UnChecked size={18} color="#666" />
            }
            <HtmlIcon>{num}</HtmlIcon>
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
                    <Badge $type={0} onClick={()=>setModuleTopic(topic)}>공부하기</Badge>
                  </ItemRow>
              ))}
            </ItemList>
        }
      </Container>
    </>
  )
}
/* <Badge $type="Workshop">Workshop</Badge> */
