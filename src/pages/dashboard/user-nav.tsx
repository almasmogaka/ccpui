import { useContext, useState } from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import OTPInputs from "../signin/OTPInputs";
import { Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import api from "../../api/axios.config";
import { NotificationContext } from "../../components/utilities/contexts/NotificationContext";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";
import FeedbackBanner from "../../components/utilities/FeedbackBanner";
import {
  TextAreaInput,
  TextInput,
} from "../../components/formInputs/FormInputs";

interface FormValues {
  name: string;
  members: number;
  about: string;
  profileUrl: string;
  createdBy: number;
}

export default function UserNav() {
  const [open, setOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const navigate = useNavigate();
  const { setBanner } = useContext(NotificationContext);
  const [feedBack, setFeedBack] = useState<NotifyProps>({
    title: "",
    message: "",
    error: false,
  });

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      setBanner(false);
      setSubmitting(true);
      console.log("values:", values);
      await api
        .post("/v1/groups", values)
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
      setCreateOpen(false);
    }
  };

  return (
    <>
      <FeedbackBanner {...feedBack} />
      <Menu as="div" className="relative">
        <MenuButton className="-m-1.5 flex items-center p-1.5">
          <span className="sr-only">Mobile dropdown menu</span>
          <div className="p-2 rounded-md bg-[#F7F7F7]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 3.75V16.25M16.25 10L3.75 10"
                stroke="#525252"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </MenuButton>
        <MenuItems
          transition
          className="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 transition focus:outline-none data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-leave:duration-75 data-enter:ease-out data-leave:ease-in"
        >
          <MenuItem>
            <button
              className="flex w-full px-3 py-1 text-sm leading-6 text-gray-900 data-focus:bg-gray-50"
              onClick={() => setCreateOpen(true)}
            >
              Create group
            </button>
          </MenuItem>
          <MenuItem>
            <button
              className="flex w-full px-3 py-1 text-sm leading-6 text-gray-900 data-focus:bg-gray-50"
              onClick={() => setOpen(true)}
            >
              Join group
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>

      {/* Join group modal */}
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200 data-enter:ease-out data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200 data-enter:ease-out data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  <span className="sr-only">Close</span>
                  <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-start sm:mt-0 sm:text-left">
                  <DialogTitle
                    as="h3"
                    className="text-base font-semibold leading-6 text-gray-900"
                  >
                    Join Group
                  </DialogTitle>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Ask your admin for the
                    </p>
                  </div>
                  <div className="h-5" />
                  <div>Verification code</div>
                  <div className="-my-5">
                    <OTPInputs />
                  </div>
                  <div>To join in with a group code</div>
                  <div className="flex flex-col gap-y-3">
                    <div className="flex items-center justify-start gap-x-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z"
                          fill="#D6D6D6"
                        />
                        <path
                          d="M6.25 10L8.75 12.5L13.75 7.5"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="text-sm leading-5 text-[#525252] not-italic align-top normal-case font-normal">
                        Use a group code
                      </p>
                    </div>
                    <div className="flex items-center justify-start gap-x-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z"
                          fill="#D6D6D6"
                        />
                        <path
                          d="M6.25 10L8.75 12.5L13.75 7.5"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="text-sm leading-5 text-[#525252] not-italic align-top normal-case font-normal">
                        Use an authorised account
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full justify-center rounded-md bg-[#F5F5F5] px-3 py-2 text-sm font-semibold text-[#A3A3A3] shadow-sm hover:bg-[#dfdcdc] hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7b1b1] sm:col-start-2"
                >
                  Join
                </button>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0"
                >
                  Cancel
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>

      {/* Create group modal */}
      <Dialog
        open={createOpen}
        onClose={setCreateOpen}
        className="relative z-10"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200 data-enter:ease-out data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 sm:items-center sm:p-0 ">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-leave:duration-200 data-enter:ease-out data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <Formik
                initialValues={{
                  name: "",
                  members: 1,
                  about: "",
                  profileUrl: "",
                  createdBy: 0,
                }}
                validationSchema={Yup.object({
                  name: Yup.string().required("Required field"),
                })}
                onSubmit={handleSubmit}
              >
                <Form className="space-y-6 w-full h-full px-0.5">
                  <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                    <button
                      type="button"
                      onClick={() => setCreateOpen(false)}
                      className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                    >
                      <span className="sr-only">Close</span>
                      <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                    </button>
                  </div>
                  <div className="sm:flex sm:items-start">
                    <div className="mt-3 text-start sm:mt-0 sm:text-left w-full">
                      <DialogTitle
                        as="h3"
                        className="text-base font-semibold pb-2 leading-6 text-gray-900 "
                      >
                        Create Group
                      </DialogTitle>

                      {/* Separator */}
                      <div
                        aria-hidden="true"
                        className="w-full absolute inset-x-0 border bg-gray-200"
                      />

                      {/* <div className="divide-y divide-white/5"> */}
                      {/* <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8"> */}
                      <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-1.5 mt-2 md:grid-cols-3">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          Group name
                        </label>
                        <TextInput
                          id="name"
                          name="name"
                          type="text"
                          className="flex col-span-2 bg-white h-11 py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>

                      <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-1.5 mt-2 md:grid-cols-3 py-4">
                        <label htmlFor="email" className="hidden md:flex">
                          <span className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case">
                            Profile image
                          </span>
                        </label>
                        <div className="flex col-span-2 space-x-3">
                          <div className="shrink-0">
                            <img
                              alt="avatar"
                              src="/image-plus.jpg"
                              className="h-16 w-16 p-4 rounded-full bg-[#F5F5F5]"
                              width={16}
                              height={16}
                            />
                          </div>

                          <div className="min-w-0 flex flex-1 items-center">
                            <div className="flex items-center gap-x-1 px-3.5 py-2.5 border border-[#D6D6D6] rounded-md shadow-sm">
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <g id="upload-cloud-02">
                                  <path
                                    id="Icon"
                                    d="M6.66602 13.3333L9.99935 10M9.99935 10L13.3327 13.3333M9.99935 10V17.5M16.666 13.9524C17.6839 13.1117 18.3327 11.8399 18.3327 10.4167C18.3327 7.88536 16.2807 5.83333 13.7493 5.83333C13.5673 5.83333 13.3969 5.73833 13.3044 5.58145C12.2177 3.73736 10.2114 2.5 7.91602 2.5C4.46424 2.5 1.66602 5.29822 1.66602 8.75C1.66602 10.4718 2.36222 12.0309 3.48847 13.1613"
                                    stroke="#424242"
                                    strokeWidth="1.66667"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </g>
                              </svg>
                              <span>Upload photo</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-1.5 mt-2 md:grid-cols-3">
                        <label
                          htmlFor="about"
                          className="text-sm font-medium leading-5 text-[#424242] not-italic align-top normal-case"
                        >
                          About
                        </label>
                        <TextAreaInput
                          id="about"
                          name="about"
                          rows="3"
                          placeholder="Write a few sentences about the group"
                          className="flex col-span-2 bg-white py-2.5 px-3.5 rounded-lg items-center border border-[#d6d6d6] focus:ring-[#03300a] focus:border-[#03300a]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="leading-3 font-thin text-xs text-white h-6">
                    Lorem ipsum, dolor sit amet consecte tur adipisicing elit.
                    Eius aliquam laudantium
                  </div>
                  {/* Separator */}
                  <div
                    aria-hidden="true"
                    className="w-full absolute inset-x-0 border bg-gray-200"
                  />
                  <div className="mt-4 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <button
                      type="submit"
                      className="inline-flex w-full justify-center rounded-lg border-2 bg-[#043d0b] py-2.5 px-4 text-base leading-6 font-semibold text-white  shadow-sm not-italic align-top normal-case hover:text-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7b1b1] sm:col-start-2"
                    >
                      Create Group
                    </button>
                    <button
                      type="button"
                      data-autofocus
                      onClick={() => setCreateOpen(false)}
                      className="mt-3 inline-flex w-full justify-center rounded-lg border-2 bg-white py-2.5 px-4  text-base leading-6 font-semibold text-[#424242] shadow-sm not-italic ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0"
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              </Formik>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}
