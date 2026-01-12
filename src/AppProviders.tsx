import type { ReactNode } from "react";
import { NotificationProvider } from "./components/utilities/contexts/NotificationContext";

const AppProviders = ({ children }: { children: ReactNode }) => {
  return <NotificationProvider>{children}</NotificationProvider>;
};

export default AppProviders;
