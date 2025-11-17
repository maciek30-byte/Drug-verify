import { useRouteError, useNavigate } from "react-router-dom";
import { ErrorDisplay } from "./ErrorDisplay";

export function RouteErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate(0); // reload current route
  };

  let errorMessage = "Wystąpił nieoczekiwany błąd";

  if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === "string") {
    errorMessage = error;
  } else if (error && typeof error === "object" && "statusText" in error) {
    errorMessage = (error as { statusText: string }).statusText;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <ErrorDisplay error={errorMessage} onRetry={handleRetry} />
      </div>
    </div>
  );
}
