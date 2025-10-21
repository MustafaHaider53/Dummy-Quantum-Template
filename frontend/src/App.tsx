import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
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
import { RecentScenarios } from "./pages/Dashboard/Scenario Module/RecentScenarios/RecentScenarios";
import { DeleteScenario } from "./pages/Dashboard/Scenario Module/DeleteScenario/DeleteScenaroi";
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

function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route element={<PublicRoute />}>
            {/* auth pages with shared auth layouts  */}
            <Route path="/" element={<AuthLayout />}>
              <Route index element={<Navigate to="login" replace />} />
              <Route path="login" element={<Login />}></Route>
              <Route path="signup" element={<SignUp />}></Route>
              <Route
                path="forgot-password"
                element={<ForgotPassword />}
              ></Route>
              <Route
                path="otp-verification"
                element={<OTPVerification />}
              ></Route>
              <Route path="reset-password" element={<ResetPassword />}></Route>

              <Route
                path="two-Factor-Authentication"
                element={<VerificationCode />}
              ></Route>
            </Route>
          </Route>

          <Route element={<PrivateRoute />}>
            {/* dashboard pages with shared dashboard layouts  */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="budgeting-tool" element={<BudgetingTool />} />
              <Route path="portfolio">
                <Route index element={<Portfolio />} />
                <Route path="property/:id" element={<PropertyDetailsPage />} />
              </Route>              
              <Route path="scenarios-list">
                <Route index element={<RecentScenarios />} />
                <Route
                  path="delete-scenario/:id"
                  element={<DeleteScenario />}
                />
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

              <Route path="logout" element={<Logout />}></Route>
              <Route path="profile-settings" element={<Profile />}>
                <Route path="set-password" element={<SetNewPassword />} />
              </Route>
              <Route path="subscription-plans" element={<Subscription />}>
                <Route index element={<SubscriptionPlans />}></Route>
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
