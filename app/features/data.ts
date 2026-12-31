import { Ride, RideRequest, RideTab } from "./types";

export const initialRides: Record<RideTab, Ride[]> = {
  upcoming: [
    { id: 1, from: "Ahmedabad", to: "Gandhinagar", startTime: "08:30", startDate: "2026-01-05", weekday: "Monday", slots: 3, price: 500, ac: false, carId: 1 },
    { id: 2, from: "Gandhinagar", to: "Ahmedabad", startTime: "18:00", startDate: "2026-01-09", weekday: "Friday", slots: 4, price: 500, ac: false, carId: 2 },
  ],
  accepted: [],
  completed: [
    { id: 3, from: "Ahmedabad", to: "Gandhinagar", startTime: "09:00", startDate: "2025-12-31", weekday: "Wednesday", slots: 2, price: 500, ac: false, carId: 1 },
  ],
  rejected: [
    { id: 4, from: "Gandhinagar", to: "Ahmedabad", startTime: "07:45", startDate: "2025-12-30", weekday: "Tuesday", slots: 1, price: 500, ac: false, carId: 2 },
  ],
};

export const initialRequests: Record<number, RideRequest[]> = {
  1: [
    { id: 101, name: "Neha Sharma", phone: "+91 98765 43210" },
    { id: 102, name: "Rahul Mehta", phone: "+91 98765 43211" },
    { id: 103, name: "Priya Patel", phone: "+91 98765 43212" },
  ],
  2: [{ id: 201, name: "Karan Singh", phone: "+91 98765 43213" }],
};

export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const locations = ["Ahmedabad", "Gandhinagar"];
export const carBrands = ["Maruti Suzuki", "Hyundai", "Tata", "Honda", "Toyota", "Kia", "Mahindra"];
export const carModels: Record<string, string[]> = {
  "Maruti Suzuki": ["Swift", "Baleno", "Dzire", "Ertiga", "Wagon R"],
  Hyundai: ["i20", "Creta", "Venue", "Verna"],
  Tata: ["Nexon", "Punch", "Altroz", "Harrier"],
  Honda: ["City", "Amaze", "Elevate"],
  Toyota: ["Innova", "Fortuner", "Glanza"],
  Kia: ["Seltos", "Sonet", "Carens"],
  Mahindra: ["XUV700", "Scorpio", "Thar"],
};
export const carTypes = ["Hatchback", "Sedan", "SUV"];
export const fuelTypes = ["Petrol", "Diesel", "CNG", "Electric"];
