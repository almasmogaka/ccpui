import { useCallback, useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router";
import { Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
import NotifyUser from "../../components/utilities/NotifyUser";
import { TextInput } from "../../components/formInputs/FormInputs";

interface FormValues {
  password: string;
  cpassword: string;
}

export default function ResetForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");
  const [loading, setLoading] = useState(true);
  const [notify, setNotify] = useState(false);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  const verifyUser = useCallback(
    async (token: string) => {
      setNotify(false);
      try {
        // const { data } = await verifyToken({
        //   variables: {
        //     input: token,
        //   },
        // });
        console.log("verifyToken:", token);
        // if (data.passTokenVerification.status === "ok") {
        //   localStorage.setItem(
        //     "client",
        //     JSON.stringify(data.passTokenVerification)
        //   );
        setLoading(false);
        // } else {
        setFeedBack({
          title: "Error",
          message: "Error occured! Please try again",
          error: true,
        });
        setNotify(true);
        // }
      } catch (error) {
        // Handle errors
        console.error("error:", error);
        throw error;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [token]
  );

  useEffect(() => {
    if (token != null) {
      // console.log("tk::", token);
      localStorage.setItem("verifyToken", token || "");
      verifyUser(token);
    }
    navigate("/verify/reset");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // const client = JSON.parse(localStorage.getItem("client") || "{}");

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      // const { data } = await changePassword({
      //   variables: {
      //     input: {
      //       password: values.password,
      //       email: client.email,
      //     },
      //   },
      // });
      console.log(":result:", values);
      // if (data.changePassword.status === "ok") {
      //   navigate("/password/reset");
      // } else {
      setFeedBack({
        title: "Error",
        message: "Error occured! Please try again",
        error: true,
      });
      setNotify(true);
      // }
    } catch (error) {
      console.error("error:", error);
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {notify && <NotifyUser {...feedBack} />}
      {loading ? (
        <div className="flex mx-auto h-screen border border-white">
          <button type="button" className="flex my-auto mx-auto" disabled>
            <svg className="animate-spin h-7 w-7 m-2" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span className="text-3xl">Verifying...</span>
          </button>
        </div>
      ) : (
        <div className="mx-auto w-80 mt-10 border border-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="mx-auto my-6"
          >
            <path
              d="M19.8332 11.6667V9.33333C19.8332 6.11167 17.2215 3.5 13.9998 3.5C10.7782 3.5 8.1665 6.11167 8.1665 9.33333V11.6667M13.9998 16.9167V19.25M10.2665 24.5H17.7332C19.6934 24.5 20.6734 24.5 21.4221 24.1185C22.0807 23.783 22.6161 23.2475 22.9517 22.589C23.3332 21.8403 23.3332 20.8602 23.3332 18.9V17.2667C23.3332 15.3065 23.3332 14.3264 22.9517 13.5777C22.6161 12.9191 22.0807 12.3837 21.4221 12.0481C20.6734 11.6667 19.6934 11.6667 17.7332 11.6667H10.2665C8.30632 11.6667 7.32623 11.6667 6.57754 12.0481C5.91897 12.3837 5.38354 12.9191 5.04798 13.5777C4.6665 14.3264 4.6665 15.3065 4.6665 17.2667V18.9C4.6665 20.8602 4.6665 21.8403 5.04798 22.589C5.38354 23.2475 5.91897 23.783 6.57754 24.1185C7.32623 24.5 8.30632 24.5 10.2665 24.5Z"
              stroke="#344054"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h1 className="text-2xl font-bold font-inter text-center">
            Set new password
          </h1>
          <p className="font-inter text-xs text-center mb-4">
            Your new password must be different to previously used passwords.
          </p>
          <Formik
            initialValues={{
              password: "",
              cpassword: "",
            }}
            validationSchema={Yup.object({
              password: Yup.string()
                .required("Required")
                .min(8, "Must be at least 8 characters"),
              cpassword: Yup.string()
                .required("Required")
                .oneOf([Yup.ref("password"), ""], "Passwords must match"),
            })}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                <TextInput
                  label="New Password"
                  name="password"
                  type="password"
                  className="text-input my-0 mb-2 py-3 w-full rounded-lg bg-[#F6F6F6] border-none focus:ring-0"
                  placeholder="Enter new password"
                />

                <TextInput
                  label="Confirm New Password"
                  name="cpassword"
                  type="password"
                  className="text-input my-0 mb-2 py-3 w-full rounded-lg bg-[#F6F6F6] border-none focus:ring-0"
                  placeholder="Confirm New Password"
                />

                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className=""
                  >
                    <rect width="20" height="20" rx="10" fill="#D0D5DD" />
                    <path
                      d="M6.25 10L8.75 12.5L13.75 7.5"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="align-top pl-1">
                    Must be atleast 8 characters
                  </span>
                </div>
                {/* <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className=""
                >
                  <rect width="20" height="20" rx="10" fill="#D0D5DD" />
                  <path
                    d="M6.25 10L8.75 12.5L13.75 7.5"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="align-top pl-1">
                  Must contain one special character
                </span>
              </div> */}
                {!isSubmitting && (
                  <button
                    className="my-3 py-2 w-full rounded-full bg-green-20BA68 text-white"
                    type="submit"
                  >
                    Reset password
                  </button>
                )}
                {isSubmitting && (
                  <div className="flex justify-center my-2 py-3 rounded-full bg-green-20BA68 text-white">
                    <svg
                      className="animate-spin h-6 w-6 mr-3"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </div>
                )}
              </Form>
            )}
          </Formik>
          <Link
            className="flex mt-3 gap-2 justify-center align-middle font-inter"
            to={"/signin"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-blue-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to <span className=" text-blue-700">Log in</span>
          </Link>
        </div>
      )}
    </>
  );
}
