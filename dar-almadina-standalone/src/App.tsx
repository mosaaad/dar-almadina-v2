import { useEffect } from "react";
import Home from "./pages/home";

export default function App() {
  useEffect(() => {
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
  }, []);

  return <Home />;
}
