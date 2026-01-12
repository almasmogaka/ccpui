import ForgotPassword from "../pages/signin/ForgotPassword";
import ResetEmailLink from "../pages/signin/ResetEmailLink";
import ResetForm from "../pages/signin/ResetForm";
import ResetPage from "../pages/signin/ResetPage";
import VerificationPage from "../pages/signup/VerificationPage";
import VerifiedPage from "../pages/signup/VerifiedPage";
import Protected from "../components/utilities/protectedRoutes";
import VerifyEmailViaToken from "../pages/signup/VerifyEmailViaToken";
import DashboardIndex from "../pages/dashboard";
import ErrorPage from "../pages/error-page";
import GroupCards from "../pages/dashboard/group-cards";
import SignUp from "../pages/signup/Index";
import SignIn from "../pages/signin/Index";
import { createBrowserRouter } from "react-router";
import Home from "../pages/home";
import MLAK from "../pages/mlak";
import MLAKClientInfo from "../pages/mlak/stepTwo";
import ParentalConsent from "../pages/mlak/stepThree";
import ExHostingConsent from "../pages/mlak/stepFour";
import MarketingConsent from "../pages/mlak/stepFive";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/mlak",
    element: <MLAK />,
  },
   {
    path: "/mlak/clientinfo",
    element: <MLAKClientInfo />,
  },
   {
    path: "/mlak/parentalconsent",
    element: <ParentalConsent />,
  },
  {
    path: "/mlak/exHostingConsent",
    element: <ExHostingConsent />,
  },
  {
    path: "/mlak/marketing",
    element: <MarketingConsent />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/dashboard",
    element: (
      <Protected>
        <DashboardIndex />
      </Protected>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <GroupCards /> },
      {
        path: "/dashboard/:groupId",
        element: <VerifiedPage />,
      },
    ],
  },
  {
    path: "/forgot/password",
    element: <ForgotPassword />,
  },
  {
    path: "reset/email-link",
    element: <ResetEmailLink />,
  },
  {
    path: "/verify/reset",
    element: <ResetForm />,
  },
  {
    path: "/password/reset",
    element: <ResetPage />,
  },
  {
    path: "/verify/email",
    element: <VerificationPage />,
  },
  {
    path: "/email/verify/:verify_code",
    element: <VerifyEmailViaToken />,
  },
  {
    path: "/email/verified",
    element: <VerifiedPage />,
  },
  // {
  //   path: "/admin",
  //   element: (
  //     <Protected>
  //       <Admin />
  //     </Protected>
  //   ),
  //   children: [
  //     {
  //       path: "/admin/users",
  //       element: <VerifiedPage />,
  //     },
  //     {
  //       path: "/admin/edit/user/:id",
  //       element: <VerifiedPage />,
  //     },
  //   ],
  // },
]);
