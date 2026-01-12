export interface IQuizAns {
  id: number;
  chat_id: number;
  quiz: string;
  answer: string;
  created_at: string;
}

export interface IChatHistory {
    id: number;
    user_id: number;
    chat_session: string;
    created_at: string;
    quizAnsList: IQuizAns[];
}

export interface ICurrentQA {
  quiz: string;
  answer: string;
}

export interface IMessage {
  role: string;
  content: string;
}
