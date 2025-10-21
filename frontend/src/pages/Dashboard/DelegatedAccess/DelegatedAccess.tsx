import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";
import { useUserProfile } from "@/hooks/useUserProfile";

export const DelegatedAccess = () => {
  const { delegatedAccess, visitPortal } = useUserProfile();
  const handleVisitPortal = (group_id: string) => {
    visitPortal({ group_id });
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex  flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack">
            Delegated Access
          </h1>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack">
            Access Your Assigned Clients Portals.
          </p>
        </div>

        <div className="relative w-full sm:w-[300px] my-4 sm:my-0">
          <InputField
            label=""
            // value={search}
            // onChange={handleSearchChange}
            placeholder="Search..."
            variant="secondaryDark"
            className="text-black text-xs h-10 rounded-md "
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-5">
        {delegatedAccess.map((user, index) => (
          <div
            key={index}
            className="bg-white rounded-lg p-4 flex flex-col items-start gap-3 shadow-sm hover:scale-105 transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <img
                src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
                alt="#"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h2 className="text-sm sm:text-base font-semibold text-black">
                  {user.tenant.user.first_name +
                    " " +
                    user.tenant.user.last_name}
                </h2>
                <p className="text-xs sm:text-sm text-dimSecondaryBlack">
                  {user.tenant.user.email}
                </p>
                <p className="text-xs sm:text-sm text-dimSecondaryBlack">
                  Can visit as: <span>{user.group}</span>
                </p>
              </div>
            </div>

            <Button
              onClick={() => {
                handleVisitPortal(user.id);
              }}
              variant="outline"
              className="mt-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white transition w-full text-xs sm:text-sm cursor-pointer "
            >
              View Portal →
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
