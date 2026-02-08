import { LaptopMinimal, LayoutList, PanelTopBottomDashed, type LucideIcon } from "lucide-react"

// export enum IconType {
//     setting = "setting",
//     to_do = "to_do",
//     flex = "flex",
// }

export const IconType = {
  setting: 'setting',
  to_do: 'to_do',
  flex: 'flex',
} as const;

export type IconType = (typeof IconType)[keyof typeof IconType];

export const CourseIcons: Record<IconType, LucideIcon> = {
  [IconType.setting]: LaptopMinimal,
  [IconType.to_do]: LayoutList,
  [IconType.flex]: PanelTopBottomDashed,
};
//커리큐럼의 각 Course 출력용
export interface ICurriculum{
    id:string, //course id
    title:string,
    icon:LucideIcon,
}
export interface ITopic{
    id: string,
    title:string,
    topic:string
}
export interface IModule{
    id: string,
    title:string,
    topics:ITopic[]
}
export interface ICourse{
    id: string,
    title: string,
    description: string,
    icon: LucideIcon,
    modules: IModule[]
}
//사용자의 진행 현황 체크용
export interface ILearningStatus{
    course_id: string,
    module_id: string,
    topic_id: string,
    is_completed: boolean,
    count?: number
}