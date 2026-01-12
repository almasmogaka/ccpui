import { useState } from "react";
import { Link } from "react-router";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
import NotifyUser from "../../components/utilities/NotifyUser";

export default function ResetEmailLink() {
  const [notify, setNotify] = useState(false);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  const resendLink = async () => {
    // const { data } = await passwordReset({
    //   variables: {
    //     input: validateUser.email
    //   },
    // });
    // console.log('resendLink:',data);
    // if (data.passwordReset.status === "ok") {
    //   localStorage.setItem("clientOutput", JSON.stringify(data.passwordReset));
    setFeedBack({
      title: "Verification code sent",
      message: "data.passwordReset.message",
      error: false,
    });
    setNotify(true);
    // }
  };

  return (
    <>
      {notify && <NotifyUser {...feedBack} />}
      <div className="mx-auto w-96 mt-40 border border-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 mx-auto my-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
        <h1 className="text-2xl font-bold font-inter text-center">
          Check your email
        </h1>
        <p className="font-inter text-xs text-center">
          We sent a password reset link to
        </p>
        <p className=" text-sm text-center font-inter">validateUser</p>

        <div className="text-center my-4">
          Didn't receive the email?
          <button
            className="font-inter mx-1 text-blue-600"
            onClick={resendLink}
          >
            Click to resend
          </button>
        </div>
        <Link
          className="flex gap-2 justify-center align-middle font-inter"
          to={"/signin"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to Log in
        </Link>
      </div>
    </>
  );
}
