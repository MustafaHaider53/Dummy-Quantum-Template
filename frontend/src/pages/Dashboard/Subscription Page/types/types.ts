export type Feature = [text: string];

export interface Plan {
  id:string
  logo: string;
  name: string;
  price: string;
  buttonText: string;
  features: Feature[];
}
