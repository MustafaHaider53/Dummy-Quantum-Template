
import type { PropertyRecord } from "@/services/portfolioServices";
import {create} from "zustand"
interface portfolioStoreType{
    properties: PropertyRecord[] | null;
    setProperties: (properties: PropertyRecord[]) => void;
    addProperties: (property: PropertyRecord) => void;
    editProperty: (property: any) => void;
    deleteProperty: (id: string) => void;
    
}

export const portfolioStore = create<portfolioStoreType>((set) => ({
    properties: null,
    addProperties: (property) =>
    set((state) => ({
      properties: state.properties ? [...state.properties, property] : [property],
    })),
  editProperty: (property) =>
    set((state) => ({
      properties: state.properties
        ? state.properties.map((p) => (p.id === property.id ? property : p))
        : [],
    })),
  deleteProperty: (id) =>
    set((state) => ({
      properties: state.properties
        ? state.properties.filter((p) => p.id !== id)
        : [],
    })),
  setProperties: (properties) => set({ properties }),
}))