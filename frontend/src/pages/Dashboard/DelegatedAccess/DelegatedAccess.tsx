// src/screens/DelegatedAccess.tsx

import { Button } from "@/components/ui/button";
import { InputField } from "@/components/InputField/InputField";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserStore } from "@/store/userStore";
import { PaginationTool } from "@/components/PaginationTool/PaginationTool";
import { getUserRole, isGuestMode } from "@/utils/roleHelper";
import { ArrowLeft } from "lucide-react";

export const DelegatedAccess = () => {
  const {
    delegatedAccess,
    visitPortal,
    pagination,
    setPagination,
    backToOwnPortal,
  } = useUserProfile();

  const currentUserProfile = useUserStore((s) => s.userProfile);
  const currentRole = getUserRole();
  const isGuest = isGuestMode();

  const currentUserEmail = currentUserProfile?.email
    ? String(currentUserProfile.email).trim().toLowerCase()
    : null;

  // Build visible items based on role
  const visibleItems = Array.isArray(delegatedAccess) ? delegatedAccess : [];

  console.debug("🎨 Rendering Delegated Access", {
    role: currentRole,
    isGuest,
    itemsCount: visibleItems.length,
    items: visibleItems,
  });

  const handleVisitPortal = (group_id: string) => {
    visitPortal({ group_id });
  };

  const handleBackToOwnPortal = () => {
    backToOwnPortal();
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Header with Back Button for Guests */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3">
            {isGuest && (
              <Button
                onClick={handleBackToOwnPortal}
                variant="outline"
                className="flex items-center gap-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Your Portal
              </Button>
            )}
          </div>
          <h1 className="text-lg sm:text-2xl font-semibold text-secondaryBlack dark:text-white mt-3">
            {isGuest ? "Your Accessible Portals" : "Delegated Access"}
          </h1>
          <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white/80">
            {isGuest
              ? "Access portals where you have been invited."
              : "Access Your Assigned Clients Portals."}
          </p>
        </div>

        <div className="relative w-full sm:w-[300px] my-4 sm:my-0">
          <InputField
            label=""
            placeholder="Search..."
            variant="secondaryDark"
            className="text-black h-10 rounded-md dark:bg-lightBlack dark:text-white dark:placeholder:text-white"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-4 pb-10">
        {!visibleItems || visibleItems.length === 0 ? (
          <div className="col-span-full text-center py-10">
            <p className="text-sm text-dimSecondaryBlack dark:text-white/80">
              {isGuest
                ? "You don't have access to any portals yet."
                : "You have not invited any users yet."}
            </p>
          </div>
        ) : (
          visibleItems.map((item: any, index: number) => {
            // For ADMIN: Show invited users (guests)
            // For GUEST: Show portal owners they can access
            const displayUser = isGuest ? item.tenant?.user : item.user;
            const firstName = displayUser?.first_name || "";
            const lastName = displayUser?.last_name || "";
            const email = displayUser?.email || "Unknown";

            const displayName =
              firstName || lastName
                ? `${firstName} ${lastName}`.trim()
                : typeof email === "string"
                ? email.split("@")[0]
                : isGuest
                ? "Portal Owner"
                : "Guest User";

            const roleLabel = item.group || "User";
            const ownerEmail = item.tenant?.user?.email || "";

            return (
              <div
                key={item.id || index}
                className="bg-white dark:bg-lightBlack rounded-lg p-4 flex flex-col items-start gap-3 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 w-full relative z-10"
              >
                <div className="flex items-center gap-3 w-full">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/709/709699.png"
                    alt="User"
                    className="w-12 h-12 rounded-full object-cover dark:border dark:border-white p-2"
                  />
                  <div className="w-full min-w-0">
                    <h2 className="text-sm sm:text-base font-semibold text-black dark:text-white">
                      {displayName}
                    </h2>
                    <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white break-words">
                      {email}
                    </p>
                    <p className="text-xs sm:text-sm text-dimSecondaryBlack dark:text-white">
                      Role: <span className="font-semibold">{roleLabel}</span>
                    </p>
                    {isGuest && ownerEmail && (
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                        Portal Owner: {ownerEmail}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => handleVisitPortal(item.id)}
                  variant="outline"
                  className="mt-2 border-primaryBrown text-primaryBrown hover:bg-primaryBrown hover:text-white transition w-full text-xs sm:text-sm cursor-pointer dark:bg-transparent dark:text-white z-20"
                >
                  {isGuest ? "Access Portal →" : "View Portal →"}
                </Button>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {visibleItems && visibleItems.length > 0 && pagination.pages > 1 && (
        <div className="flex justify-center items-center absolute bottom-0 left-[40%] z-40 py-3">
          <PaginationTool
            currentPage={pagination.page}
            totalPages={pagination.pages}
            onPageChange={(newPage) =>
              setPagination((prev) => ({ ...prev, page: newPage }))
            }
          />
        </div>
      )}
    </div>
  );
};

export default DelegatedAccess;
