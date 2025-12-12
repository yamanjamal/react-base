import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "./ErrorFallback";

const index = ({ children }: { children: JSX.Element }) => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // reset the state of your app so the error doesn't happen again
        // but for me ill just so reoad :)
        window.location.reload();
      }}
    >
      {children}
    </ErrorBoundary>
  );
};

export default index;
