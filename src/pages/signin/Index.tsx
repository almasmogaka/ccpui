
import { Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import { useContext, useState } from "react";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
// import axios from "../../api/axios.config";
import axios from "axios";
import FeedbackBanner from "../../components/utilities/FeedbackBanner";
import { NotificationContext } from "../../components/utilities/contexts/NotificationContext";
import {
  CheckboxField,
  TextInput,
} from "../../components/formInputs/FormInputs";
import { Link, useNavigate } from "react-router";

interface FormValues {
  emailAddress: string;
  password: string;
}

export default function SignIn() {
  const navigate = useNavigate();
  const { setBanner } = useContext(NotificationContext);
  // const [myIp, setMyIp] = useState<string>('false');
  // const [notify, setNotify] = useState<boolean>(false);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  // useEffect(() => {
  //   fetch('https://api64.ipify.org?format=json')
  // .then(response => response.json())
  // .then(data => {
  //   const ipAddress = data.ip;
  //   setMyIp(ipAddress);
  // })
  // .catch(error => {
  //   console.error('Error fetching IP address:', error);
  // });
  // }, []);

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      setBanner(false);
      setSubmitting(true);
      console.log("error:", values);
      await axios
        .post("https://authkeycloak.almaslimited.com/realms/m-auth-service-realm/protocol/openid-connect/token", {
          client_id: 'm-auth-service-client',
          client_secret: 'bZj6RuhuxwDFad6DNPT9eEkYUrDx7ssn',
          grant_type: 'password',
          username: 'almas',
          password: '1234567',
        })
        .then(function (response) {
          console.log(response);
          localStorage.setItem("token", JSON.stringify(response.data.token));
          navigate("/dashboard");
          setBanner(true);
        })
        .catch(function (error) {
          console.log(error);
          setFeedBack({
            title: "",
            message: "Username/Password incorrect",
            error: true,
          });
        });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <FeedbackBanner {...feedBack} />
      <div className="flex mx-auto min-h-full flex-1 max-w-6xl">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 gap-y-8">
          <div className="flex flex-col lg:justify-center h-full mx-auto w-full max-w-sm lg:w-96 gap-y-6">
            <div className="grid justify-items-center">
              <img
                className=" pt-5"
                src="/logo.png"
                alt="side cover" 
              />
            </div>
            <div className="grid justify-items-center w-full">
              <h1 className="text-3xl font-semibold leading-[38px] text-[#141414] not-italic">
                Welcome back
              </h1>
              <h2 className="mt-3 text-base font-normal leading-6 text-neutral-600 not-italic">
                Welcome back! Please enter your details.
              </h2>
            </div>
            <div className="flex flex-col h-full items-center relative overflow-hidden gap-y-6">
              <Formik
                initialValues={{
                  emailAddress: "almasdev2018@gmail.com",
                  password: "TestPass@77",
                }}
                validationSchema={Yup.object({
                  emailAddress: Yup.string()
                    .email("Invalid email address")
                    .required("Required field"),
                  password: Yup.string()
                    .min(8, "Must be at least 8 characters")
                    .required("Required field"),
                })}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-6 w-full h-full px-0.5">
                    <div className="flex flex-col relative gap-y-5 w-full">
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="emailAddress"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          Email
                        </label>
                        <TextInput
                          id="emailAddress"
                          name="emailAddress"
                          type="email"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6]
                        focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="password"
                          className="text-sm leading-5 font-medium text-[#424242] h-5 not-italic align-top normal-case"
                        >
                          Password
                        </label>
                        <TextInput
                          id="password"
                          name="password"
                          type="password"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6]
                        focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                    </div>
                    <div className="pl-0.5 flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckboxField />
                        <label
                          htmlFor="remember-me"
                          className="ml-1 text-sm leading-5 text-[#424242] h-5 not-italic align-top normal-case"
                        >
                          Remember for 30 days
                        </label>
                      </div>

                      <div className="text-sm leading-6">
                        <a
                          href="/auth/forgot-password"
                          className="text-sm leading-5 text-[#03300a] font-semibold h-5 not-italic align-top normal-case"
                        >
                          Forgot password?
                        </a>
                      </div>
                    </div>

                    <div>
                      {!isSubmitting && (
                        <button
                          type="submit"
                          className="w-full justify-center rounded-lg border-2 bg-[#043d0b] py-2.5 px-4
                    text-base leading-6 text-white not-italic align-top normal-case font-semibold"
                        >
                          Sign in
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
                          Processing ...
                        </div>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
              <div className="flex w-full justify-center items-baseline gap-x-1">
                <p className="text-sm leading-5 text-[#525252] not-italic align-top normal-case">
                  Don’t have an account?
                </p>
                <Link
                  to={"/signup"}
                  className="text-sm font-semibold leading-5 text-[#03300a] not-italic align-top normal-case"
                >
                  Sign up
                </Link>
              </div>
              {/* </form> */}
            </div>
          </div>
        </div>
        <div className="relative hidden w-0 sm:min-w-120 sm:flex">
          {/* <img
            className="absolute pt-5 h-full"
            src="/logo.png"
            alt="side cover"
          /> */}
        </div>
      </div>
    </>
  );
}
