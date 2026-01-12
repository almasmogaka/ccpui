import { useRouteError } from "react-router";

type RouteError = {
  status?: number;
  statusText?: string;
  message?: string;
};

export default function ErrorPage() {
  const error = useRouteError() as RouteError | Error;

  console.error(error);

  const errorMessage = (() => {
    if ("status" in error && "statusText" in error) {
      return `${error.status} - ${error.statusText}`;
    }
    if ("message" in error) {
      return error.message;
    }
    return error?.toString() || "Unknown error";
  })();

  return (
    <div id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{errorMessage}</i>
      </p>
    </div>
  );
}
