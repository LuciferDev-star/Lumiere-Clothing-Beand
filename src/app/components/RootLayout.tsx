import { Outlet } from "react-router";
import { pageShell } from "../styles/layout";

export default function RootLayout() {
  return (
    <div className={pageShell}>
      <Outlet />
    </div>
  );
}
