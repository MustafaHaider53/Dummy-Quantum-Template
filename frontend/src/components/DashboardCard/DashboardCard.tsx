import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ReactElement } from "react";
interface Props {
  title: string;
  value: string;
  icon: string;
  arrow: React.ReactNode;
}

export const DashboardCard = ({ title, value, icon, arrow }: Props) => {
  return (
    <div className="w-full sm:w-[48%] lg:w-[23%]">
      <Card className="py-3">
        <CardHeader>
          <CardTitle className="text-xs font-normal text-black/60">
            {title}
          </CardTitle>
          <CardDescription>
            <h3 className="text-sm font-semibold text-secondaryBlack">
              {value}
            </h3>

            <div className="flex items-center justify-between">
              <div className="flex items-center justify-start text-primaryBrown gap-1">
                {arrow}
                <p className="">+5.2%</p>
              </div>
              <img src={icon} alt="#" />
            </div>
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};
