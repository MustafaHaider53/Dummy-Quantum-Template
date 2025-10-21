import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthLayout } from "./layouts/AuthLayout/AuthLayout";
import { Login } from "./pages/Auth/Login/Login";
import { SignUp } from "./pages/Auth/SignUp/SignUp";
import { ForgotPassword } from "./pages/Auth/ForgotPassword/ForgotPassword";
import { ResetPassword } from "./pages/Auth/ResetPassword/ResetPassword";
import { OTPVerification } from "./pages/Auth/OTPVerification/OTPVerification";
import { QRCode } from "./pages/Auth/2FA/QRCode/QRCode";
import { VerificationCode } from "./pages/Auth/2FA/VerificationCode/VerificationCode";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import { Dashboard } from "./pages/Dashboard/Dashboard/Dashboard";
import { BudgetingTool } from "./pages/Dashboard/BudgetingTool/BudgetingTool";
function App() {
  return (
    <Routes>
      {/* auth pages with shared auth layouts  */}
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<Login />}></Route>
        <Route path="signup" element={<SignUp />}></Route>
        <Route path="forgot-password" element={<ForgotPassword />}></Route>
        <Route path="reset-password" element={<ResetPassword />}></Route>
        <Route path="otp-verification" element={<OTPVerification />}></Route>
        <Route path="qrcode-verification" element={<QRCode />}></Route>
        <Route path="verification-code" element={<VerificationCode />}></Route>
      </Route>

      {/* dashboard pages with shared dashboard layouts  */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="budgeting-tool" element={<BudgetingTool />} />
        {/* <Route path="scenario" element={<ScenarioBuilder />} /> */}
        {/* <Route path="ai" element={<AIAssistant />} /> */}
        {/* <Route path="cma" element={<CMATool />} /> */}
        {/* <Route path="snapshot" element={<SnapshotGenerator />} /> */}
        {/* <Route path="academy" element={<QuantumAcademy />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
