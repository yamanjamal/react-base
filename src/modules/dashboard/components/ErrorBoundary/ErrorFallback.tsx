import { Alert, AlertTitle } from "@mui/material";

const ErrorFallback = ({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: (...args: Array<unknown>) => void;
}) => {
  return (
    <div className=" lg:px-10 lg:pt-12  ">
      <Alert severity="error">
        <AlertTitle>Oh No, An Error</AlertTitle>
        {error.message}

        <br></br>
        <strong
          className="hover:underline cursor-pointer"
          onClick={resetErrorBoundary}
        >
          Try Again.
        </strong>
      </Alert>
    </div>
  );
};

export default ErrorFallback;
