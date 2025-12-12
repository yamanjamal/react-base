import { useEffect } from "react";
import { BrowserRouter, useNavigate } from "react-router-dom";
import { EventEmitterEnums, eventEmitter } from "services/eventEmitter";

const Listener = ({ children }: { children: JSX.Element }) => {
  const navigate = useNavigate();
  useEffect(() => {
    eventEmitter.addListener(EventEmitterEnums.NAVIGATE, navigate);
    return () => {
      eventEmitter.removeAllListeners(EventEmitterEnums.NAVIGATE);
    };
  }, []);

  return <>{children}</>;
};

export const BrowserRouterWrapper = ({
  children,
}: {
  children: JSX.Element;
}) => (
  <BrowserRouter>
    <Listener>{children}</Listener>
  </BrowserRouter>
);
