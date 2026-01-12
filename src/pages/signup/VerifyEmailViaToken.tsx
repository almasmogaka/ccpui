import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import NotifyUser from "../../components/utilities/NotifyUser";
import type { NotifyProps } from "../../components/utilities/interfaces/utillty.interface";

export default function VerifyEmailViaToken() {
  // const { verify_code } = useParams();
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
      try {
        // const { data } = await verifyToken({
        //   variables: {
        //     input: {
        //       token: token,
        //       code: verify_code,
        //     },
        //   },
        // });
        // console.log("verifyToken:", data);
        if (token) {
          localStorage.setItem(
            "client",
            ""
            // JSON.stringify(data.tokenVerification)
          );
          setLoading(false);
          navigate("/email/verified");
        } else {
          if (token) {
            setFeedBack({
              title: "Error",
              message:
                "The link has expired. You will be redirected to request a new verification link.",
              error: true,
            });
            setNotify(true);
            setTimeout(() => {
              navigate("/verify/reset");
            }, 3000);
          }
          setFeedBack({
            title: "Error",
            message: "Error occured! Please try again",
            error: true,
          });
          setNotify(true);
        }
      } catch (error) {
        console.error("error:", error);
        throw error;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [token]
  );

  useEffect(() => {
    if (token != null) {
      localStorage.setItem("verifyToken", token || "");
      verifyUser(token);
    }
    navigate("/verify/reset");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <>
      {notify && <NotifyUser {...feedBack} />}
      {loading && (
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
      )}
    </>
  );
}
