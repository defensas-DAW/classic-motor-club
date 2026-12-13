export const fallbackVehicleImage = 'images/vehicles/placeholder.webp';

export interface Vehicle {
  id: string;
  name: string;
  image: string;
  year: number;
  category: string;
  description: string;
  powerCv: number;
  displacementCc: number;
  history: string;
  featured: boolean;
  ownerName: string;
  ownerSurname: string;
  ownerEmail: string;
}
