import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";
import { useUserProfile } from "@/hooks/useUserProfile";
import { PaginationTool } from "@/components/PaginationTool/PaginationTool";


export const DelegatedAccess = () => {
  const { delegatedAccess, visitPortal, pagination, setPagination } =
    useUserProfile();
  const handleVisitPortal = (group_id: string) => {
    visitPortal({ group_id });
  };

  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <div className="flex  flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white">
            Delegated Access
          </h1>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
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
            className="text-black  h-10 rounded-md dark:bg-lightBlack dark:text-white dark:placeholder:text-white"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-5">
        {delegatedAccess.length <= 0 ? (
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
            You are not invited for any role yet.
          </p>
        ) : (
          delegatedAccess.map((user, index) => (
            <div
              key={index}
              className="bg-white dark:bg-lightBlack rounded-lg p-4 flex flex-col items-start gap-3 shadow-sm hover:scale-105 transition-all duration-300 w-full"
            >
              <div className="flex items-center gap-3 w-full">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
                  alt="#"
                  className="w-12 h-12 rounded-full object-cover dark:border dark:border-white p-2"
                />
                <div className="w-full min-w-0">
                  <h2 className="text-sm sm:text-base font-semibold text-black dark:text-white ">
                    {user.tenant.user.first_name
                      ? user.tenant.user.first_name +
                        " " +
                        user.tenant.user.last_name
                      : "Unknown"}
                  </h2>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white break-words ">
                    {user.tenant.user.email}
                  </p>
                  <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                    Can visit as: <span>{user.group}</span>
                  </p>
                </div>
              </div>

              <Button
                onClick={() => {
                  handleVisitPortal(user.id);
                }}
                variant="outline"
                className="mt-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white transition w-full text-xs sm:text-sm cursor-pointer dark:bg-transparent dark:text-white "
              >
                View Portal →
              </Button>
            </div>
          ))
        )}
      </div>
      <div className="absolute bottom-2 flex justify-center w-full">
        <PaginationTool
          currentPage={pagination.page}
          totalPages={pagination.pages}
          onPageChange={(newPage) => {
            setPagination((prev) => ({ ...prev, page: newPage }));
          }}
        />
      </div>
    </div>
  );
};
