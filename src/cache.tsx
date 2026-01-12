// import { InMemoryCache, makeVar } from "@apollo/client/core";
// import {
//   initAuth,
//   initChatHistory,
//   initCurrMsg,
//   initIQuizAns,
//   initUserValidation,
// } from "./utilities/placeholders";
// import { IChatHistory, ICurrentQA, IQuizAns } from "./interfaces/chat";

// // Read the value from local storage when the app initializes
// const authUser = localStorage.getItem("user");
// const validateUser = localStorage.getItem("validateUserVar");
// const accessToken = !!localStorage.getItem("accessToken");
// const redirectUrl = localStorage.getItem("redirectUrlVar");

// export const authVar = makeVar<string>(JSON.stringify(initAuth));
// export const validateUserVar = makeVar<string>(
//   JSON.stringify(initUserValidation)
// );
// export const isLoggedInVar = makeVar<boolean>(accessToken);
// export const redirectUrlVar = makeVar<string>("/ask");
// export const chatHistoryVar = makeVar<IChatHistory[]>(initChatHistory);
// export const currentQAVar = makeVar<ICurrentQA>(initCurrMsg);
// export const messagesVar = makeVar<IQuizAns[]>(initIQuizAns);
// export const sessionChatIdVar = makeVar<number>(0);

// // If a stored value exists, use it; otherwise, use the default value
// if (validateUser !== null) {
//   validateUserVar(validateUser);
// }

// if (authUser !== null) {
//   const userData = JSON.parse(authUser).user;
//   authVar(JSON.stringify(userData));
// }

// if (redirectUrl !== null) {
//   redirectUrlVar(redirectUrl);
// }

// export function setAuthVar(value: string): void {
//   authVar(value);
//   localStorage.setItem("userVar", value);
// }

// export function setValidateUserVar(value: string): void {
//   validateUserVar(value);
//   localStorage.setItem("validateUserVar", value);
// }

// export function setRedirectUrlVar(value: string): void {
//   redirectUrlVar(value);
//   localStorage.setItem("redirectUrlVar", value);
// }

// export function setChatHistoryVar(value: IChatHistory[]): void {
//   chatHistoryVar(value);
// }

// export function setCurrentQAVar(value: ICurrentQA): void {
//   currentQAVar(value);
// }

// export function setMessages(value: IQuizAns[]): void {
//   messagesVar(value);
// }

// const cache = new InMemoryCache();
// //   {
// //   typePolicies: {
// //     Query: {
// //       fields: {
// //         steps: {
// //           read() {
// //             return stepVar();
// //           },
// //         },
// //       },
// //     },
// //   },
// // }

// // async function configureCachePersistence() {
// //   await persistCache({
// //     cache,
// //     storage: window.localStorage,
// //   });
// // }

// // configureCachePersistence();

// export default cache;
