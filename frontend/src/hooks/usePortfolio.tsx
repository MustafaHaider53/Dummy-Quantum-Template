import {
  addPropertyService,
  deletePropertyService,
  getPropertyDetailService,
  getPropertyListService,
  updatePropertyService,
} from "@/services/portfolioServices";
import { portfolioStore } from "@/store/portfolioStore";
import type { addPropertyPayload } from "@/Types/portfolioTypes";
import { AxiosError } from "axios";
import { useEffect } from "react";
import toast from "react-hot-toast";

export const usePortfolio = () => {
  const {
    properties,
    addProperties,
    deleteProperty,
    setProperties,
    editProperty,
  } = portfolioStore();
  const getPropertyList = async () => {
    try {
      const response = await getPropertyListService();
      if (response) {
        setProperties(response);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
      }
    }
  };

  const addProperty = async (data: addPropertyPayload) => {
    try {
      const response = await addPropertyService(data);
      if (response) {
        addProperties(response);
        toast.success("Property added successfully", { id: "propertySuccess" });
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        toast.error(error.response?.data.message || "Property not added");
      }
    }
  };
  const deletePropertybyID = async (id: string) => {
    try {
      await deletePropertyService(id);

      deleteProperty(id);
      toast.success("Property Deleted Successfully.", {
        id: "deletedProperty",
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        toast.error(error.response?.data.message || "Error Please try again.", {
          id: "deletedProperty",
        });
      }
    }
  };
  const getPropertyDetail = async (id: string) => {
    try {
      return await getPropertyDetailService(id);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
      }
    }
  };
  const updateProperty = async (id: string, payload: addPropertyPayload) => {
    try {
      const response = await updatePropertyService(id, payload);
      if (response) {
        editProperty(response);
        toast.success("Property Deleted Successfully.", {
          id: "deletedProperty",
        });
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        toast.error(error.response?.data.message || "Error Please try again.", {
          id: "updateProperty",
        });
      }
    }
  };
  useEffect(() => {
    getPropertyList();
  }, []);
  return {
    properties,
    getPropertyList,
    addProperty,
    deletePropertybyID,
    getPropertyDetail,
    updateProperty,
  };
};
