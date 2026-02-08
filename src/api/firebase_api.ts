import { collection, doc, FirestoreError, 
    getDocs, query, setDoc, where} from "firebase/firestore";
import { db } from "../firebase";
import type { ILearningStatus } from "../types";

// export const enum ErrorCode {
//     permission_denied = "permission-denied",
//     not_found = "not-found",
//     aborted = "aborted"
// }

export const ErrorCode = {
  permission_denied: 'permission',
  not_found: 'not-found',
  aborted: "aborted"
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

const COLLECTION = "learning_status"
const DefaultErrorMessage = "알수 없는 오류 입니다. 다시시도해주세요."

const errorMessage = (code: ErrorCode) => {
    switch(code){
        case ErrorCode.permission_denied:
            return "권한이 없습니다."
        case ErrorCode.not_found:
            return "문서를 찾을 수 없습니다."
        case ErrorCode.aborted:
            return "치리중 문제가 발생하였습니다. 다시시도해주세요."
        default:
            return DefaultErrorMessage
    }
}

export interface IResult{
    result: boolean
    data: ILearningStatus[]
    message: string | null
}

export const getStatus = async (user_email:string) => {
    let result : IResult = {
        result: false,
        data: [],
        message: null
    }
    try{
        const doc_query = query(
            collection(db,COLLECTION),
            where("user_email", "==", user_email),
        )
        const snapshot = await getDocs(doc_query)
        const _status = snapshot.docs.map(doc => ({
            ...doc.data()
        }));
        result.result = true
        result.data = _status as ILearningStatus[]
    }catch(err){
        result.result = false
        if(err instanceof FirestoreError){
            result.message = errorMessage(err.code as ErrorCode)
        }else{
            result.message = DefaultErrorMessage
        }
        console.log(err)
    }
    return result;
}
// 학습 상태 업데이트
export const updateStatus = async (user_email: string, status: ILearningStatus) => {
    let result : IResult = {
        result: false,
        data: [],
        message: null
    }
    //최신 상태로 업데이트
    try{
        console.log(user_email, status)
        const docId = `${user_email}_${status.course_id}_${status.module_id}_${status.topic_id}`;
        await setDoc(doc(db, COLLECTION, docId),{
            ...status,
            user_email: user_email
        })
        result.result = true;
    }catch(err){
        console.log(err);
        result.result= false;
        if(err instanceof FirestoreError){
            result.message = errorMessage(err.code as ErrorCode)
        }else{
            result.message = DefaultErrorMessage
        }
    }
    return result;
}

// export const deleteStatus = async (uid:string,doc_id:string) => {
//     let result : IResult = {
//         result: false,
//         data: [],
//         message: null
//     }
//     if(!uid || !doc_id) return result
//     try{
//         await deleteDoc(doc(db, COLLECTION, doc_id))
//         await deleteFile(uid,doc_id)
//         result.result = true;
//     }catch(err){
//         console.log(err);
//         result.result= false;
//         if(err instanceof FirestoreError){
//             result.message = errorMessage(err.code as ErrorCode)
//         }else{
//             result.message = DefaultErrorMessage
//         }       
//     }
//     return result;
// }

// export const deleteImage = async (uid:string,doc_id:string) => {
//     let result : IResult = {
//         result: false,
//         data: [],
//         message: null
//     }
//     if(!uid || !doc_id) return result
//     console.log(uid,doc_id)
//     try{
//         await deleteFile(uid,doc_id)
//         // update image link
//         await updateDoc(doc(db, COLLECTION, doc_id),{
//             "image_link":""
//         })
//         result.result = true;
//     }catch(err){
//         console.log(err);
//         result.result= false;
//         if(err instanceof FirestoreError){
//             result.message = errorMessage(err.code as ErrorCode)
//         }else{
//             result.message = DefaultErrorMessage
//         }       
//     }
//     return result;
// }