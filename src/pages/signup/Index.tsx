import { useContext, useState } from "react";
import { Form, Formik, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
import * as Yup from "yup";
import { TextInput } from "../../components/formInputs/FormInputs";
import { NotificationContext } from "../../components/utilities/contexts/NotificationContext";
import axios from "../../api/axios.config";
import FeedbackBanner from "../../components/utilities/FeedbackBanner";

interface FormValues {
  surName: string;
  email: string;
  phoneNo: string;
  password: string;
  firstName: string;
  idNo: string;
  roleCode: number;
}

export default function SignUp() {
  const navigate = useNavigate();
  const { setBanner } = useContext(NotificationContext);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  // useEffect(() => {
  //   fetch("https://api64.ipify.org?format=json")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       const ipAddress = data.ip;
  //       // setMyIp(ipAddress);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching IP address:", error);
  //     });
  // }, []);
  // const handleChange = (event: any) => {
  //   const name = event.target.name;
  //   const value = event.target.value;
  //   setInputs((prevValues) => ({ ...prevValues, [name]: value }));
  // };

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      setBanner(false);
      setSubmitting(true);
      console.log("error:", values);
      await axios
        .post(
          "/v1/auth/register",
          values
          //   {
          //   emailb: "gormogaka@gmail.com",
          //   firstName: "Test",
          //   idNo: null,
          //   password: "12345678",
          //   phoneNo: null,
          //   surName: "Angwenyi",
          // }
        )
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
            message: "Kindly check your details and try again",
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
      <div className="flex min-h-full flex-1">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 gap-y-8">
          <div className="flex flex-col lg:justify-center h-full mx-auto w-full max-w-sm lg:w-96 gap-y-8">
            <div className="flex flex-col gap-y-6">
              <div className="grid justify-items-center">
                <img
                  className=" pt-5"
                  src="/logo.png"
                  alt="side cover"
                />
              </div>
              <div className="grid justify-items-center w-full">
                <h1 className="text-3xl font-semibold leading-[38px] text-[#141414] not-italic">
                  Create an account
                </h1>
                <h2 className="mt-3 text-base font-normal leading-6 text-neutral-600 not-italic">
                  Start your journey in financial growth.
                </h2>
              </div>
            </div>
            <div className="flex flex-col h-full items-center relative overflow-hidden py-8 lg:py-0 gap-y-6">
              <Formik
                initialValues={{
                  surName: "",
                  email: "",
                  phoneNo: "",
                  password: "",
                  firstName: "",
                  idNo: "",
                  roleCode: 1,
                }}
                validationSchema={Yup.object({
                  surName: Yup.string().required("Required field"),
                  email: Yup.string()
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
                          htmlFor="firstName"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          First Name
                        </label>
                        <TextInput
                          id="firstName"
                          name="firstName"
                          type="text"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="surName"
                          className="text-sm leading-5 font-medium text-[#424242] h-5 not-italic align-top normal-case"
                        >
                          Last Name
                        </label>
                        <TextInput
                          id="surName"
                          name="surName"
                          type="text"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          Email
                        </label>
                        <TextInput
                          id="email"
                          name="email"
                          type="email"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="phoneNo"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          Phone Number
                        </label>
                        <TextInput
                          id="phoneNo"
                          name="phoneNo"
                          type="text"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                      <div className="flex flex-col gap-y-1.5">
                        <label
                          htmlFor="idNo"
                          className="text-sm leading-5 font-medium text-[#424242] h-5 not-italic align-top normal-case"
                        >
                          Enter your National ID
                        </label>
                        <TextInput
                          id="idNo"
                          name="idNo"
                          type="text"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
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
                          type="text"
                          className="flex bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                        <label className="text-sm leading-5 font-medium text-[#424242] not-italic align-top normal-case">
                          Must be at least 8 characters.
                        </label>
                      </div>
                      {!isSubmitting && (
                        <button
                          type="submit"
                          className="w-full justify-center rounded-lg border-2 bg-[#043d0b] py-2.5 px-4 text-base leading-6 text-white not-italic align-top normal-case font-semibold  "
                        >
                          Get started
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
            </div>
            <div className="flex w-full justify-center items-baseline gap-x-1">
              <p className="text-sm leading-5 text-[#525252] not-italic align-top normal-case">
                Don’t have an account?
              </p>
              <Link
                to={"/signin"}
                className="text-sm font-semibold leading-5 text-[#03300a] not-italic align-top normal-case"
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
        <div className="relative hidden w-0 flex-1 lg:block">
          <img
            className="absolute inset-0 h-full w-full py-4 pr-4"
            src="/signup.png"
            alt="side cover"
          />
        </div>
      </div>
    </>
  );
}
