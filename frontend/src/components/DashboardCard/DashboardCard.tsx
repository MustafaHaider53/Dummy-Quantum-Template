import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Props {
  title: string;
  value: string;
  icon: string;
  arrow: React.ReactNode;
}

export const DashboardCard = ({ title, value, icon, arrow }: Props) => {
  return (
    <div className="w-full ">
      <Card className="py-3 bg-white dark:bg-lightBlack dark:border-none">
        <CardHeader>
          <CardTitle className="text-xs sm:text-sm font-normal text-dimSecondaryBlack dark:text-white">
            {title}
          </CardTitle>
          <CardDescription>
            <h3 className="text-lg sm:text-2xl font-medium text-secondaryBlack dark:text-white">
              {value}
            </h3>

            <div className="text-sm sm:text-base flex items-center justify-between">
              <div className="flex items-center justify-between text-primaryBrown dark:text-white gap-1">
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
