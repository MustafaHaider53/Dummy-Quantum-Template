import PortfolioValue from "../assets/dashboard/Portfolio Value.svg";
import netEquity from "../assets/dashboard/Net Equity.svg";
import cashFlow from "../assets/dashboard/cashflow.svg";
import { RxDashboard } from "react-icons/rx";
import { Wallet, Building, BotMessageSquare } from "lucide-react";
import { HiOutlinePresentationChartLine } from "react-icons/hi2";
import { MdOutlineScreenshot } from "react-icons/md";
import { PiGraduationCap } from "react-icons/pi";
import delegatedAccess from "../assets/dashboard/Delegated Access.svg";
export type DashboardCardItem = {
  title: string;
  value: string;
  percentage: string;
  icon: string;
};

export const DashboardCardData = [
  {
    title: "Total Portfolio Value",
    value: "2,450,000",
    percentage: "+5.2%",
    icon: PortfolioValue,
  },
  {
    title: "Net Equity",
    value: "765,250",
    percentage: "+8.7%",
    icon: netEquity,
  },
  {
    title: "Monthly Cashflow",
    value: "3,850",
    percentage: "+2.1%",
    icon: cashFlow,
  },
  {
    title: "XP Progress",
    value: "1,245 XP",
    percentage: "+5.2%",
    icon: netEquity,
  },
];

export const links = [
  { icon: <RxDashboard size={20} />, label: "Dashboard", to: "." },
  {
    icon: <Wallet size={20} />,
    label: "Budgeting Tool",
    to: "budgeting-tool",
  },
  {
    icon: <Building size={20} />,
    label: "Scenario Builder",
    to: "scenario-builder",
  },
  {
    icon: <BotMessageSquare size={20} />,
    label: "AI Assistant",
    to: "ai-assistant",
  },
  {
    icon: <HiOutlinePresentationChartLine size={20} />,
    label: "CMA Tool",
    to: "cma-tool",
  },
  {
    icon: <MdOutlineScreenshot size={20} />,
    label: "Snapshot Generator",
    to: "snapshot-generator",
  },
  {
    icon: <PiGraduationCap size={20} />,
    label: "Quantum Academy",
    to: "academy",
  },
  {
    icon: <img src={delegatedAccess} alt="#" className="size-5" />,
    label: "Delegated Access",
    to: "delegated-access",
  },
];
