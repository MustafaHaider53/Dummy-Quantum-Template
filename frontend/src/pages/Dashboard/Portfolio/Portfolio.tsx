import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Property } from "@/components/Property/Property";
import { DialogBox } from "@/components/Dialog/Dialog";
import { AddProperty } from "@/modals/AddProperty/AddProperty";
import { Plus } from "lucide-react";
import { Outlet } from "react-router-dom";

export const Portfolio = () => {
  const [propertyModal, setPropertyModal] = useState(false);

  return (
    <>
      <div className="flex justify-end mb-2">
        <Button
          onClick={() => {
            setPropertyModal(true);
          }}
          variant="secondary"
          size="sm"
          className="mt-2 bg-primaryBrown text-white text-xs hover:bg-primaryBrown/80 cursor-pointer sm:text-sm py-4 sm:py-5"
        >
          <Plus /> Add Property
        </Button>
      </div>
      <Property />
      <DialogBox
        title="Add Property"
        isOpen={propertyModal}
        showCloseButton={true}
        toggleButton={() => {
          setPropertyModal(false);
        }}
      >
        <AddProperty toggleButton={() => setPropertyModal(false)}></AddProperty>
      </DialogBox>
      <Outlet />
    </>
  );
};
