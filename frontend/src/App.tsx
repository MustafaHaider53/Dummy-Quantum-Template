import "./App.css";
import {
  Navigate,
  Route,
  Routes,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import { AuthLayout } from "./layouts/AuthLayout/AuthLayout";
import { Login } from "./pages/Auth/Login/Login";
import { SignUp } from "./pages/Auth/SignUp/SignUp";
import { ForgotPassword } from "./pages/Auth/ForgotPassword/ForgotPassword";
import { ResetPassword } from "./pages/Auth/ResetPassword/ResetPassword";
import { OTPVerification } from "./pages/Auth/OTPVerification/OTPVerification";
import { VerificationCode } from "./pages/Auth/2FA/VerificationCode/VerificationCode";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import { Dashboard } from "./pages/Dashboard/Dashboard/Dashboard";
import { BudgetingTool } from "./pages/Dashboard/Budgeting Module/BudgetingTool/BudgetingTool";
import { Profile } from "./pages/Dashboard/Profile/Profile";
import { SetNewPassword } from "./pages/Dashboard/SetNewPassword/SetNewPassword";
import { Logout } from "./pages/Dashboard/Logout/Logout";
import { Subscription } from "./pages/Dashboard/Subscription Page/Subscription/Subscription";
import { AiAssistant } from "./pages/Dashboard/AiAssistant/AiAssistant";
import { QuantumAcademy } from "./pages/Dashboard/AcademyModule/QuantumAcademy/QuantumAcademy";
import { LessonList } from "./pages/Dashboard/AcademyModule/LessonList/LessonList";
import { Lecture } from "./pages/Dashboard/AcademyModule/Lecture/Lecture";
import { DelegatedAccess } from "./pages/Dashboard/DelegatedAccess/DelegatedAccess";
import { ScenarioBuilder } from "./pages/Dashboard/Scenario Module/ScenarioBuilder/ScenarioBuilder";
import { CMATool } from "./pages/Dashboard/CMATool/CMATool";
import { AdvisorList } from "./pages/Dashboard/AdvisorList/AdvisorList";
import { NewScenario } from "./pages/Dashboard/Scenario Module/NewScenario/NewScenario";
import { AIAdvicePopUP } from "./pages/Dashboard/Scenario Module/AIAdvicePopUp/AIAdvicePopUP";
import { CompareScenarioPopup } from "./pages/Dashboard/Scenario Module/ComapreScenarioPopup/ComapreScenarioPopup";
import { Toaster } from "react-hot-toast";
import { CompareScenario } from "./pages/Dashboard/Scenario Module/CompareScenario/CompareScenario";
import { CloneScenario } from "./pages/Dashboard/Scenario Module/CloneScenario/CloneScenario";
import { GenerateSnapshotReport } from "./pages/Dashboard/SnapshotGenerator Module/GenerateSnapshotReport/GenerateSnapshotReport";
import { RecentSnapshots } from "./pages/Dashboard/SnapshotGenerator Module/RecentSnapshots/RecentSnapshots";
import { SnapshotDetails } from "./pages/Dashboard/SnapshotGenerator Module/SnapshotDetails/SnapshotDetails";
import { SnapshotExporter } from "./pages/Dashboard/SnapshotGenerator Module/SnapshotExporter/SnapshotExporter";
import PublicRoute from "./routes/PublicRoute";
import PrivateRoute from "./routes/PrivateRoute";
import { PaymentForm } from "./pages/Dashboard/Subscription Page/PaymentForm/PaymentForm";
import { SubscriptionPlans } from "./pages/Dashboard/Subscription Page/SubscriptionPlans/SubscriptionPlans";
import { ThemeProvider } from "./components/ThemeProvider/ThemeProvider";
import { Portfolio } from "./pages/Dashboard/Portfolio/Portfolio";
import PropertyDetailsPage from "./pages/Dashboard/PropertyDetailsPage/PropertyDetailsPage";
import { ApplyScenario } from "./pages/Dashboard/Scenario Module/ApplyScenario/ApplyScenario";
import { ScenarioForm } from "./pages/Dashboard/Scenario Module/ScenarioForm/ScenarioFrom";
import {
  hasSubscriptionAccess,
  getUserRole,
  isGuestMode,
} from "./utils/roleHelper";
import toast from "react-hot-toast";

const ProtectedSubscriptionRoute = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userRole = getUserRole();
  const isGuest = isGuestMode();

  useEffect(() => {
    // Block access for ADVISOR and PARTNER roles
    if (!hasSubscriptionAccess(userRole) || isGuest) {
      console.log(
        "❌ Subscription access denied for role:",
        userRole,
        "isGuest:",
        isGuest
      );
      toast.error("Access denied. Only admins can manage subscriptions.");

      // Redirect to dashboard
      navigate("/dashboard", { replace: true });
    }
  }, [userRole, isGuest, navigate, location.pathname]);

  // Don't render if user doesn't have access
  if (!hasSubscriptionAccess(userRole) || isGuest) {
    return null;
  }

  return <>{children}</>;
};

function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/" element={<AuthLayout />}>
              <Route index element={<Navigate to="login" replace />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route path="otp-verification" element={<OTPVerification />} />
              <Route path="reset-password" element={<ResetPassword />} />
              <Route
                path="two-Factor-Authentication"
                element={<VerificationCode />}
              />
            </Route>
          </Route>

          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="budgeting-tool" element={<BudgetingTool />} />
              <Route path="portfolio">
                <Route index element={<Portfolio />} />
                <Route path="property/:id" element={<PropertyDetailsPage />} />
              </Route>
              <Route path="apply-scenario">
                <Route index element={<ApplyScenario />} />
                <Route path="create-scenario" element={<ScenarioForm />} />
                <Route
                  path="scenarioDetails/:id"
                  element={<ScenarioBuilder />}
                />
                <Route path="new-scenario" element={<NewScenario />} />
                <Route
                  path="compare-scenario"
                  element={<CompareScenarioPopup />}
                />
                <Route path="clone-scenario" element={<CloneScenario />} />
                <Route path="Ai-Advice-PopUP" element={<AIAdvicePopUP />} />
                <Route path="compare-scenarios" element={<CompareScenario />} />
              </Route>
              <Route path="ai-assistant" element={<AiAssistant />} />
              <Route path="cma-tool" element={<CMATool />} />
              <Route path="snapshot-list">
                <Route index element={<RecentSnapshots />} />
                <Route
                  path="generate-report"
                  element={<GenerateSnapshotReport />}
                />
                <Route
                  path="export-snapshot-report/:id"
                  element={<SnapshotExporter />}
                />
                <Route
                  path="snapshot-details/:id"
                  element={<SnapshotDetails />}
                >
                  <Route
                    path="export-snapshot-report"
                    element={<SnapshotExporter />}
                  />
                </Route>
              </Route>

              <Route path="academy" element={<QuantumAcademy />}>
                <Route path=":courseId/lesson-list" element={<LessonList />} />
                <Route
                  path=":courseId/lesson-list/:title"
                  element={<Lecture />}
                />
              </Route>

              <Route path="delegated-access" element={<DelegatedAccess />} />
              <Route path="advisor-list" element={<AdvisorList />} />
              <Route path="logout" element={<Logout />} />
              <Route path="profile-settings" element={<Profile />}>
                <Route path="set-password" element={<SetNewPassword />} />
              </Route>

              {/* Protected Subscription Routes - Only accessible by ADMIN */}
              <Route
                path="subscription-plans"
                element={
                  <ProtectedSubscriptionRoute>
                    <Subscription />
                  </ProtectedSubscriptionRoute>
                }
              >
                <Route index element={<SubscriptionPlans />} />
                <Route path="paymentform/:id" element={<PaymentForm />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </ThemeProvider>
    </>
  );
}

export default App;
