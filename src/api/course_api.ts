import { CourseIcons, IconType } from "../types"

const JSON_BASE = "https://raw.githubusercontent.com/365vibecoding/course/refs/heads/main/json"
const HTML_BASE = "https://raw.githubusercontent.com/365vibecoding/course/refs/heads/main/public"

export async function curriculumList(){
    const itemList = await fetch(`${JSON_BASE}/curriculum_item.json`).then(res => res.json())
    // console.log(itemList)
    return  itemList.map((data: any) => ({
            ...data,
            icon: CourseIcons[data.icon as IconType],
        })
    )
}
export async function courseList(course_json:string){
    const data = await fetch(`${JSON_BASE}${course_json}`).then(res => res.json())
    const course = {
        ...data,
        description: data.description.join("\n"),
        icon: CourseIcons[data.icon as IconType],
    }
    return course
}
export async function readMD(file_path:string){
    const data = await fetch(file_path).then(res => res.text());
    return data
}
export async function readHTML(file_path:string){
    const data = await fetch(`${HTML_BASE}/${file_path}`).then(res => res.text());
    return data
}