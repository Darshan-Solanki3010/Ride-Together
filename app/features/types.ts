export type Screen = "signup" | "otp" | "login" | "dashboard";
export type RideTab = "upcoming" | "accepted" | "completed" | "rejected";
export type PassengerTab = "upcoming" | "completed" | "cancelled";
export type PassengerBookingStatus = "pending" | "accepted";

export type CarDetails = {
  id: number;
  brand: string;
  model: string;
  registrationNumber: string;
  seatingCapacity: number;
  carType: string;
  fuelType: string;
  manufacturingYear: number;
  frontPhoto: string;
  backPhoto: string;
  ac: boolean;
};

export type RideRequest = {
  id: number;
  name: string;
  phone: string;
};

export type Ride = {
  id: number;
  from: string;
  to: string;
  startTime: string;
  startDate: string;
  endDate?: string;
  weekday: string;
  slots: number;
  price: number;
  ac: boolean;
  carId?: number;
};

