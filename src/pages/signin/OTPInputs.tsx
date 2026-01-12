import { useRef, useState } from "react";

export default function OTPInputs() {
  const [otp, setOtp] = useState(Array(4).fill("")); // Array with 6 empty strings
  const inputRefs = useRef<HTMLInputElement[]>([]); // Array of refs for each input field

  const handleKeyDown = (e: {
    key: string;
    metaKey: boolean;
    preventDefault: () => void;
    target: EventTarget;
  }) => {
    if (
      !/^[0-9]{1}$/.test(e.key) &&
      e.key !== "Backspace" &&
      e.key !== "Delete" &&
      e.key !== "Tab" &&
      !e.metaKey
    ) {
      e.preventDefault();
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      const target = e.target as HTMLInputElement;
      const index = inputRefs.current.indexOf(target);
      if (index > 0) {
        setOtp((prevOtp) => [
          ...prevOtp.slice(0, index - 1),
          "",
          ...prevOtp.slice(index),
        ]);
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleInput = (e: { target: HTMLInputElement }) => {
    const { target } = e;
    const index = inputRefs.current.indexOf(target);
    if (target.value) {
      setOtp((prevOtp) => [
        ...prevOtp.slice(0, index),
        target.value,
        ...prevOtp.slice(index + 1),
      ]);
      if (index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleFocus = (e: { target: { select: () => void } }) => {
    e.target.select();
  };

  const handlePaste = (e: {
    preventDefault: () => void;
    clipboardData: { getData: (arg0: string) => string };
  }) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");
    if (!new RegExp(`^[0-9]{${otp.length}}$`).test(text)) {
      return;
    }
    const digits = text.split("");
    setOtp(digits);
  };

  return (
    <section className="bg-white py-8 dark:bg-dark">
      <div className="container px-1.5">
        <form id="otp-form" className="flex gap-2">
          {otp.map((digit, index) => (
            <input
              placeholder="0"
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onPaste={handlePaste}
              // ref={(el) => (inputRefs.current[index] = el )}
              ref={(el) => {
                if (el) inputRefs.current[index] = el;
              }}
              className="shadow-xs flex w-16 items-center justify-center 
              rounded-xl border border-[#D6D6D6] bg-white p-2 text-center text-5xl 
              font-medium text-[#043D0B] outline-none sm:text-4xl dark:border-dark-3 
              dark:bg-white/5 leading-15 tracking-tighter not-italic
              focus:ring-[#03300a] focus:border-[#064910] valid:border focus:shadow-sm "
            />
          ))}
        </form>
      </div>
    </section>
  );
}
