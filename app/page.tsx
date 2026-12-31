"use client";

import { FormEvent, useState } from "react";
import AddRideModal from "./features/AddRideModal";
import AuthFeature from "./features/AuthFeature";
import CarModal from "./features/CarModal";
import DashboardHeader from "./features/DashboardHeader";
import MyCars from "./features/MyCars";
import PassengerDashboard from "./features/PassengerDashboard";
import Profile from "./features/Profile";
import RideRequests from "./features/RideRequests";
import RiderDashboard from "./features/RiderDashboard";
import { carBrands, initialRequests, initialRides } from "./features/data";
import { CarDetails, PassengerBookingStatus, PassengerTab, RideRequest, RideTab, Screen } from "./features/types";

type DashboardMode = "rider" | "passenger" | "profile" | "cars";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [formError, setFormError] = useState("");
  const [otp, setOtp] = useState("");
  const [activeTab, setActiveTab] = useState<RideTab>("upcoming");
  const [rides, setRides] = useState(initialRides);
  const [showRideModal, setShowRideModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardMode, setDashboardMode] = useState<DashboardMode>("rider");
  const [selectedRideId, setSelectedRideId] = useState<number | null>(null);
  const [rideRequests, setRideRequests] = useState(initialRequests);
  const [acceptedRequests, setAcceptedRequests] = useState<Record<number, RideRequest[]>>({});
  const [showCarModal, setShowCarModal] = useState(false);
  const [cars, setCars] = useState<CarDetails[]>([]);
  const [editingCarId, setEditingCarId] = useState<number | null>(null);
  const [carAc, setCarAc] = useState(false);
  const [carBrand, setCarBrand] = useState(carBrands[0]);
  const [frontPhoto, setFrontPhoto] = useState("");
  const [backPhoto, setBackPhoto] = useState("");
  const [selectedRideCarId, setSelectedRideCarId] = useState<number | "">("");
  const [passengerTab, setPassengerTab] = useState<PassengerTab>("upcoming");
  const [passengerSearch, setPassengerSearch] = useState({ from: "", to: "" });
  const [passengerBookings, setPassengerBookings] = useState<Record<number, PassengerBookingStatus>>({ 1: "accepted", 2: "pending" });
  const [selectedWeekdays, setSelectedWeekdays] = useState<string[]>([]);

  function submitSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = ["firstName", "lastName", "phone", "email", "password"] as const;
    if (fields.find((field) => !String(data.get(field) ?? "").trim())) return setFormError("Please complete every account field.");
    if (String(data.get("password")).length < 6) return setFormError("Password must contain at least 6 characters.");
    setFormError("");
    setScreen("otp");
  }

  function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp !== "1111") return setFormError("Invalid OTP. Use the demo OTP 1111.");
    setFormError("");
    setScreen("dashboard");
  }

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setScreen("dashboard");
  }

  function addRide(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const from = String(data.get("from"));
    const to = String(data.get("to"));
    const slots = Number(data.get("slots"));
    const price = Number(data.get("price"));
    const startDate = String(data.get("startDate") ?? "");
    const endDate = String(data.get("endDate") ?? "");
    const carId = Number(data.get("carId"));
    if (from === to) return setFormError("Starting point and destination must be different.");
    if (!cars.some((car) => car.id === carId)) return setFormError("Select an added car.");
    if (!Number.isInteger(slots) || slots < 1 || slots > 4) return setFormError("Slots must be a whole number from 1 to 4.");
    if (selectedWeekdays.length === 0) return setFormError("Select at least one weekday.");
    if (!Number.isFinite(price) || price <= 0) return setFormError("Price must be greater than zero.");
    if (!startDate) return setFormError("Start date is required.");
    if (endDate && endDate < startDate) return setFormError("End date cannot be before start date.");
    setRides((current) => ({ ...current, upcoming: [...current.upcoming, {
      id: Date.now(), from, to, startTime: String(data.get("startTime")), startDate,
      endDate: endDate || undefined, weekday: selectedWeekdays.join(", "), slots, price,
      ac: data.get("ac") === "on", carId,
    }] }));
    setActiveTab("upcoming");
    setFormError("");
    setShowRideModal(false);
    setSelectedWeekdays([]);
  }

  function acceptRequest(rideId: number, request: RideRequest) {
    const ride = rides.upcoming.find((item) => item.id === rideId);
    if (!ride || (acceptedRequests[rideId] ?? []).length >= ride.slots) {
      if (ride) setFormError("This ride is full.");
      return;
    }
    setRideRequests((current) => ({ ...current, [rideId]: (current[rideId] ?? []).filter((item) => item.id !== request.id) }));
    setAcceptedRequests((current) => ({ ...current, [rideId]: [...(current[rideId] ?? []), request] }));
  }

  function rejectRequest(rideId: number, requestId: number) {
    setRideRequests((current) => ({ ...current, [rideId]: (current[rideId] ?? []).filter((request) => request.id !== requestId) }));
  }

  function sendRideRequest(rideId: number) {
    setPassengerBookings((current) => ({ ...current, [rideId]: "pending" }));
  }

  function confirmRideRequest(rideId: number) {
    setPassengerBookings((current) => ({ ...current, [rideId]: "accepted" }));
  }

  function saveCarDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const registrationNumber = String(data.get("registrationNumber") ?? "").trim();
    const manufacturingYear = Number(data.get("manufacturingYear"));
    const currentYear = new Date().getFullYear();
    if (!frontPhoto || !backPhoto) return setFormError("Please upload both front and back car photos.");
    if (!registrationNumber) return setFormError("Car registration number is required.");
    if (manufacturingYear < 1900 || manufacturingYear > currentYear) return setFormError(`Manufacturing year must be between 1900 and ${currentYear}.`);
    if (editingCarId === null && cars.length >= 2) return setFormError("You can add a maximum of 2 cars.");
    const updatedCar: CarDetails = {
      id: editingCarId ?? Date.now(), brand: String(data.get("brand")), model: String(data.get("model")),
      registrationNumber, seatingCapacity: Number(data.get("seatingCapacity")), carType: String(data.get("carType")),
      fuelType: String(data.get("fuelType")), manufacturingYear, frontPhoto, backPhoto, ac: carAc,
    };
    setCars((current) => editingCarId === null ? [...current, updatedCar] : current.map((car) => car.id === editingCarId ? updatedCar : car));
    setFormError("");
    setShowCarModal(false);
    setEditingCarId(null);
  }

  function openCarModal(carId?: number) {
    setFormError("");
    setEditingCarId(carId ?? null);
    const car = cars.find((item) => item.id === carId);
    setCarBrand(car?.brand ?? carBrands[0]);
    setFrontPhoto(car?.frontPhoto ?? "");
    setBackPhoto(car?.backPhoto ?? "");
    setCarAc(car?.ac ?? false);
    setShowCarModal(true);
  }

  function openRideModal() {
    setFormError("");
    setSelectedRideCarId("");
    setShowRideModal(true);
  }

  const passengerRides = [...rides.upcoming, ...rides.completed, ...rides.rejected];
  const selectedRide = rides.upcoming.find((ride) => ride.id === selectedRideId);

  if (screen === "signup" || screen === "otp" || screen === "login") {
    return <AuthFeature screen={screen} formError={formError} otp={otp} setOtp={setOtp} setScreen={setScreen} submitSignup={submitSignup} verifyOtp={verifyOtp} submitLogin={submitLogin} />;
  }

  return (
    <main className="dashboard">
      <DashboardHeader menuOpen={menuOpen} dashboardMode={dashboardMode} setMenuOpen={setMenuOpen} setDashboardMode={setDashboardMode} setScreen={setScreen} />
      <section className="dashboard-content">
        {dashboardMode === "cars" && <MyCars cars={cars} openCarModal={openCarModal} />}
        {dashboardMode === "profile" && <Profile onBack={() => setDashboardMode("rider")} />}
        {dashboardMode !== "profile" && dashboardMode !== "cars" && selectedRide && (
          <RideRequests ride={selectedRide} requests={rideRequests[selectedRide.id] ?? []} acceptedRequests={acceptedRequests[selectedRide.id] ?? []} car={cars.find((car) => car.id === selectedRide.carId)} onBack={() => setSelectedRideId(null)} acceptRequest={acceptRequest} rejectRequest={rejectRequest} />
        )}
        {dashboardMode !== "profile" && dashboardMode !== "cars" && !selectedRide && (
          dashboardMode === "passenger" ? (
            <PassengerDashboard rides={passengerRides} passengerTab={passengerTab} passengerSearch={passengerSearch} passengerBookings={passengerBookings} completedRides={rides.completed} cancelledRides={rides.rejected} setPassengerTab={setPassengerTab} setPassengerSearch={setPassengerSearch} sendRideRequest={sendRideRequest} confirmRideRequest={confirmRideRequest} />
          ) : (
            <RiderDashboard rides={rides} rideRequests={rideRequests} acceptedRequests={acceptedRequests} cars={cars} activeTab={activeTab} setActiveTab={setActiveTab} openRideModal={openRideModal} openCarModal={openCarModal} setSelectedRideId={setSelectedRideId} />
          )
        )}
      </section>
      {showRideModal && <AddRideModal cars={cars} formError={formError} selectedCarId={selectedRideCarId} selectedWeekdays={selectedWeekdays} setSelectedCarId={setSelectedRideCarId} setSelectedWeekdays={setSelectedWeekdays} onSubmit={addRide} onClose={() => setShowRideModal(false)} onAddCar={() => { setShowRideModal(false); openCarModal(); }} />}
      {showCarModal && <CarModal cars={cars} editingCarId={editingCarId} formError={formError} carAc={carAc} carBrand={carBrand} frontPhoto={frontPhoto} backPhoto={backPhoto} setCarAc={setCarAc} setCarBrand={setCarBrand} setFrontPhoto={setFrontPhoto} setBackPhoto={setBackPhoto} onSubmit={saveCarDetails} onClose={() => setShowCarModal(false)} />}
    </main>
  );
}
