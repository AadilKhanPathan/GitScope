import Navbar from "./component/Navbar";
import { SessionProvider } from "next-auth/react";
import Provider from "../SessionProvider";

export default function MainLayout({ children }) {
  return (
    <>
    <Provider>
      <Navbar />

      {children}
      </Provider>
    </>
  );
}