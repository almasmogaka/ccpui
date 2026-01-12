// import { useState } from "react";
import { useNavigate } from "react-router";

export default function VerifiedPage() {
    const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/signin");
  };

  return (
    <>
      <div className="mx-auto w-80 mt-10 border border-white">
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
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h1 className="text-2xl font-bold font-inter text-center">
          Email verified
        </h1>
        <p className="font-inter text-xs text-center">
        Your email has been successfully verified.<br/> Click below to log in magically.
        </p>
            <button
            onClick={handleContinue}
            className="flex my-6 mx-auto py-2 px-16 font-inter rounded-full bg-green-20BA68 text-white"
            type="submit"
          >
            Sign in
          </button>
      </div>
    </>
  );
}
