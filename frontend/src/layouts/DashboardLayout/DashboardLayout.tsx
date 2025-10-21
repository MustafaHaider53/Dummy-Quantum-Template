import Sidebar from "../../components/SideBar/SideBar";
import Header from "../../components/Header/Header";
import { Outlet } from "react-router-dom";

const DashboardLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen">
      {/* Header on top */}
      <Header />

      {/* Below header: Sidebar + Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:flex">
          <Sidebar />
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-4 bg-[#F2F2F2] dark:bg-darkBlack">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
