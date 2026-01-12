import { createContext, useState, type ReactNode } from "react";

interface NotificationContextType {
  notify: boolean;
  setBanner: (state: boolean) => void;
}

// Create the context
export const NotificationContext = createContext<NotificationContextType>({
  notify: false,
  setBanner: () => false,
});

// Provide the context
export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notify, setNotify] = useState<boolean>(false);

  const setBanner = (status: boolean) => {
    setNotify(status);
  };

  return (
    <NotificationContext.Provider value={{ notify, setBanner }}>
      {children}
    </NotificationContext.Provider>
  );
};
