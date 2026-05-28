export interface CarColor {
  id: string;
  name: string;
  hex: string;
  price: number;
  imageFilter: string; // Tailwinds CSS filter classes to simulate different paint jobs!
  textColor: string;
}

export interface WheelOption {
  id: string;
  name: string;
  size: string;
  price: number;
  description: string;
}

export interface TechPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
}

export interface TestDriveBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  location: string;
  model: string;
  status: 'Confirmado' | 'Pendente';
  createdAt: string;
}

export interface CarSpecs {
  acceleration: string;
  topSpeed: string;
  range: string;
  power: string;
  battery: string;
  chargingTime: string;
}
