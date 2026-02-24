import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ILearningStatus, ITopic } from "./types";
// import { getAuth, onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { updateStatus as dbUpdateStatus, getStatus } from "./api/firebase_api";

//firestore 로그인 상태 체크
interface AuthStore {
  user: any;
  loading: boolean;
  initUser: () => void;
  logout: () => void;
  // subscribeAuth: () => void;
}
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: true,
  initUser: () => {
    (async () => {
      await auth.authStateReady()
      set({ user: auth.currentUser, loading: false });
    })();
  },
  logout: () => {
    set({user: null})
  }
  // subscribeAuth: () => {
    // const auth = getAuth();
    // onAuthStateChanged(auth, (user) => {
    //     console.log("Auth state changed",user)
    //   set({ user, loading: false });
    // });
  // },
}));

//Learning Status 관리용
// interface LearningStore{
//     learning_status: ILearningStatus[]
//     loadStatus: (user_email:string) => void,
//     checkStatus: (user_email: string, course_id: string, module_id: string, topic_id: string) => void
//     reset: () => void
// }

// export const useLearningStore = create<LearningStore>()(
//   persist(
//     (set) => ({
//       learning_status: [],
//       loadStatus: (user_email) => //DB에서 초기 데이터 가져오기
//         set(() => {
//           (async() => {
//             const result = await getStatus(user_email)
//             if(result.result){
//               return {
//                 learning_status : result.data.map((d) => {
//                   course_id: d.course_id
//                   module_id: d.module_id
//                   topic_id: d.topic_id
//                   is_completed: d.is_completed
//                   count: d.count ? d.count : 0
//                 })
//               }
//             }
//           })();
//           return {learning_status : []};
//         }),
//       checkStatus: (user_email, course_id, module_id, topic_id) =>
//         set((state) => {
//             const exists = state.learning_status.some(
//                 (item) =>
//                     item.course_id === course_id &&
//                     item.module_id === module_id &&
//                     item.topic_id === topic_id
//             );
//             //DB 추가 혹은 업데이트 처리
//             (async () => {
//               await dbCheckStatus(user_email, course_id, module_id, topic_id)
//             })();
//             if (!exists) {
//                 return {
//                     learning_status: [
//                     ...state.learning_status,
//                     { course_id, module_id, topic_id, is_completed: true, count: 1 },
//                     ],
//                 };
//             }
//             return {
//                 learning_status: state.learning_status.map((item) =>
//                     item.course_id === course_id &&
//                     item.module_id === module_id &&
//                     item.topic_id === topic_id
//                     ? { ...item, is_completed: true, count: item.count ? item.count + 1 : 1 }
//                     : item
//                 ),
//             };
//       }),

//       reset: () => set({ learning_status: [] }),
//     }),
//     {
//       name: "learning-status-storage", // localStorage key
//     }
//   )
// );

interface LearningStore {
  learning_status: ILearningStatus[];
  loadFromFirestore: (user_email: string) => Promise<void>;
  updateStatus: (user_email:string, status: ILearningStatus) => void;
}

export const useLearningStore = create<LearningStore>()(
  persist(
    (set, get) => ({
      learning_status: [],

      // Firestore → Zustand 초기 로드
      loadFromFirestore: async (user_email: string) => {
        const data = await getLearningStatus(user_email)
        set({ learning_status: data });
      },

      // Zustand 업데이트 + Firestore 동기화
      updateStatus: async (user_email:string, status: ILearningStatus) => {
        const current = get().learning_status;
        const updated = [
          ...current.filter(
            (s) =>
              !(
                s.course_id === status.course_id &&
                s.module_id === status.module_id &&
                s.topic_id === status.topic_id
              )
          ),
          status,
        ];
        // Firestore 저장
        await dbUpdateStatus(user_email, status);
        // store 저장
        set({ learning_status: updated });
      },
    }),
    {
      name: "learning-status-storage", // LocalStorage key
    }
  )
);

//학습코스 선택 여부 체크
interface SelectedTopicStore {
  selected_course_id: string | null;
  selected_module_id: string | null;
  selected_topic: ITopic | null;
  setCourse: (id: string | null) => void;
  setModule: (id: string | null) => void;
  setTopic: (topic: ITopic | null) => void;
}
export const useSelectedTopic = create<SelectedTopicStore>((set) => ({
  selected_course_id: null,
  selected_module_id: null,
  selected_topic: null,
  setCourse: (id: string | null) => {
    set({selected_course_id: id})
  },
  setModule: (id: string | null) => {
    set({selected_module_id: id})
  },
  setTopic: (topic: ITopic | null) => {
    set({selected_topic: topic})
  },
}));

async function getLearningStatus(user_email: string){
  const result = await getStatus(user_email)
  const data: ILearningStatus[] = [];
  if(result.result){
    result.data.forEach((item) => {
      data.push({
        ...item
      })
    })
  }
  return data;
}