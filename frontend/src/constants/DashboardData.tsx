import PortfolioValue from "../assets/dashboard/Portfolio Value.svg";
import netEquity from "../assets/dashboard/Net Equity.svg";
import cashFlow from "../assets/dashboard/cashflow.svg";
import xpYellow from "../assets/dashboard/xpyellow.svg";
import { navIcons } from "@/assets/Navlinks/navlinksIcon";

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
    icon: xpYellow,
  },
];

export const links = [
  {
    icon: navIcons.dash,
    label: "Dashboard",
    to: ".",
  },
  {
    icon: navIcons.Budget,
    label: "Budgeting Tool",
    to: "budgeting-tool",
  },
  { icon: navIcons.Portfolio, label: "Portfolio", to: "portfolio" },
  {
    icon: navIcons.scenario,
    label: "Scenario Builder",
    to: "apply-scenario",
  },
  {
    icon: navIcons.AiAssistant,
    label: "AI Assistant",
    to: "ai-assistant",
  },
  {
    icon: navIcons.CMA,
    label: "CMA Tool",
    to: "cma-tool",
  },
  {
    icon: navIcons.snapshot,
    label: "Snapshot Generator",
    to: "snapshot-list",
  },
  // {
  //   icon: navIcons.Accademy,
  //   label: "Quantum Academy",
  //   to: "academy",
  // },
  {
    icon: navIcons.Delegated,
    label: "Delegated Access",
    to: "delegated-access",
  },
];
