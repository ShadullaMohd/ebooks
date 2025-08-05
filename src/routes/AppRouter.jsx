import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "../components/Auth/SignIn";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/home" element={<Home />} />
      <Route path="/dashboard" element=<Dashboard /> />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
