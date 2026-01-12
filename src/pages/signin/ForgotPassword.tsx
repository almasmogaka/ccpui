import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import NotifyUser from "../../components/utilities/NotifyUser";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
import { TextInput } from "../../components/formInputs/FormInputs";

interface FormValues {
  email: string;
}

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [notify, setNotify] = useState(false);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  //   const createClient: any = JSON.parse(
  //     localStorage.getItem("createClient") || "{}"
  //   );

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      // const { data } = await passwordReset({
      //   variables: {
      //     input: values.email,
      //   },
      // });
      // Handle the mutation result
      console.log(":result:", values);
      // const { status, message } = data.passwordReset;
      if (values) {
        localStorage.setItem("clientOutput", JSON.stringify(values));
        navigate("/reset/email-link");
      } else {
        setFeedBack({
          title: "Error",
          message: "message",
          error: true,
        });
        setNotify(true);
      }
    } catch (error) {
      // Handle errors
      console.error("error:", error);
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {notify && <NotifyUser {...feedBack} />}
      <div className="mx-auto w-96 mt-10 border border-white">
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
            d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
          />
        </svg>

        <h1 className="text-2xl font-bold font-inter text-center">
          Forgot password?
        </h1>
        <p className="font-inter text-xs text-center mb-4">
          No worries, we’ll send you reset instructions.
        </p>
        <Formik
          initialValues={{
            email: "",
          }}
          validationSchema={Yup.object({
            email: Yup.string()
              .email("Invalid email address")
              .required("Required"),
          })}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <TextInput
                name="email"
                type="email"
                className="text-input my-0 mb-2 py-3 w-full rounded-lg bg-[#F6F6F6] border-none focus:ring-0"
                placeholder="Enter your email"
              />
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
          Back to <span className="text-blue-700">Log in</span>
        </Link>
      </div>
    </>
  );
}
