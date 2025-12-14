import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Loader from "./components/layout/Loader";
import CustomCursor from "./components/cursor/CustomCursor";
import ScrollProgress from "./components/layout/ScrollProgress";

export default function App() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <ScrollProgress />


      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}
