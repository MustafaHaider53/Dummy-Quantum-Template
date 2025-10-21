import type { ReactNode } from "react";

export type Feature = [text: string, enabled: boolean];

export interface Plan {
  logo:string
  name: string;
  price: string;
  buttonText: string;
  features: Feature[];
}
