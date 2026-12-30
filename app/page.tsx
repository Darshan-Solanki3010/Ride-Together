"use client";

import { FormEvent, useState } from "react";

type Screen = "signup" | "otp" | "login" | "dashboard";
type RideTab = "upcoming" | "accepted" | "completed" | "rejected";
type PassengerTab = "upcoming" | "completed" | "cancelled";
type PassengerBookingStatus = "pending" | "accepted";

type CarDetails = {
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

type RideRequest = {
  id: number;
  name: string;
  phone: string;
};

type Ride = {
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

const initialRides: Record<RideTab, Ride[]> = {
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

const initialRequests: Record<number, RideRequest[]> = {
  1: [
    { id: 101, name: "Neha Sharma", phone: "+91 98765 43210" },
    { id: 102, name: "Rahul Mehta", phone: "+91 98765 43211" },
    { id: 103, name: "Priya Patel", phone: "+91 98765 43212" },
  ],
  2: [
    { id: 201, name: "Karan Singh", phone: "+91 98765 43213" },
  ],
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const locations = ["Ahmedabad", "Gandhinagar"];
const carBrands = ["Maruti Suzuki", "Hyundai", "Tata", "Honda", "Toyota", "Kia", "Mahindra"];
const carModels: Record<string, string[]> = {
  "Maruti Suzuki": ["Swift", "Baleno", "Dzire", "Ertiga", "Wagon R"],
  Hyundai: ["i20", "Creta", "Venue", "Verna"],
  Tata: ["Nexon", "Punch", "Altroz", "Harrier"],
  Honda: ["City", "Amaze", "Elevate"],
  Toyota: ["Innova", "Fortuner", "Glanza"],
  Kia: ["Seltos", "Sonet", "Carens"],
  Mahindra: ["XUV700", "Scorpio", "Thar"],
};
const carTypes = ["Hatchback", "Sedan", "SUV"];
const fuelTypes = ["Petrol", "Diesel", "CNG", "Electric"];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [formError, setFormError] = useState("");
  const [otp, setOtp] = useState("");
  const [activeTab, setActiveTab] = useState<RideTab>("upcoming");
  const [rides, setRides] = useState(initialRides);
  const [showRideModal, setShowRideModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardMode, setDashboardMode] = useState<"rider" | "passenger" | "profile" | "cars">("rider");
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
  const [passengerBookings, setPassengerBookings] = useState<Record<number, PassengerBookingStatus>>({
    1: "accepted",
    2: "pending",
  });
  const [selectedWeekdays, setSelectedWeekdays] = useState<string[]>([]);

  function submitSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = ["firstName", "lastName", "phone", "email", "password"] as const;
    const missingField = fields.find((field) => !String(data.get(field) ?? "").trim());

    if (missingField) {
      setFormError("Please complete every account field.");
      return;
    }

    const password = String(data.get("password"));
    if (password.length < 6) {
      setFormError("Password must contain at least 6 characters.");
      return;
    }

    setFormError("");
    setScreen("otp");
  }

  function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp !== "1111") {
      setFormError("Invalid OTP. Use the demo OTP 1111.");
      return;
    }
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

    if (from === to) {
      setFormError("Starting point and destination must be different.");
      return;
    }

    if (!cars.some((car) => car.id === carId)) {
      setFormError("Select an added car.");
      return;
    }

    if (!Number.isInteger(slots) || slots < 1 || slots > 4) {
      setFormError("Slots must be a whole number from 1 to 4.");
      return;
    }

    if (selectedWeekdays.length === 0) {
      setFormError("Select at least one weekday.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setFormError("Price must be greater than zero.");
      return;
    }

    if (!startDate) {
      setFormError("Start date is required.");
      return;
    }

    if (endDate && endDate < startDate) {
      setFormError("End date cannot be before start date.");
      return;
    }

    setRides((current) => ({
      ...current,
      upcoming: [
        ...current.upcoming,
        {
          id: Date.now(),
          from,
          to,
          startTime: String(data.get("startTime")),
          startDate,
          endDate: endDate || undefined,
          weekday: selectedWeekdays.join(", "),
          slots,
          price,
          ac: data.get("ac") === "on",
          carId,
        },
      ],
    }));
    setActiveTab("upcoming");
    setFormError("");
    setShowRideModal(false);
    setSelectedWeekdays([]);
  }

  function acceptRequest(rideId: number, request: RideRequest) {
    const ride = rides.upcoming.find((item) => item.id === rideId);
    if (!ride) return;

    const acceptedCount = (acceptedRequests[rideId] ?? []).length;
    if (acceptedCount >= ride.slots) {
      setFormError("This ride is full.");
      return;
    }

    setRideRequests((current) => ({
      ...current,
      [rideId]: (current[rideId] ?? []).filter((item) => item.id !== request.id),
    }));
    setAcceptedRequests((current) => ({
      ...current,
      [rideId]: [...(current[rideId] ?? []), request],
    }));
  }

  function rejectRequest(rideId: number, requestId: number) {
    setRideRequests((current) => ({
      ...current,
      [rideId]: (current[rideId] ?? []).filter((request) => request.id !== requestId),
    }));
  }

  function sendRideRequest(rideId: number) {
    setPassengerBookings((current) => ({
      ...current,
      [rideId]: "pending",
    }));
  }

  function confirmRideRequest(rideId: number) {
    setPassengerBookings((current) => ({
      ...current,
      [rideId]: "accepted",
    }));
  }

  function saveCarDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const registrationNumber = String(data.get("registrationNumber") ?? "").trim();
    const manufacturingYear = Number(data.get("manufacturingYear"));
    const currentYear = new Date().getFullYear();

    if (!frontPhoto || !backPhoto) {
      setFormError("Please upload both front and back car photos.");
      return;
    }

    if (!registrationNumber) {
      setFormError("Car registration number is required.");
      return;
    }

    if (manufacturingYear < 1900 || manufacturingYear > currentYear) {
      setFormError(`Manufacturing year must be between 1900 and ${currentYear}.`);
      return;
    }

    if (editingCarId === null && cars.length >= 2) {
      setFormError("You can add a maximum of 2 cars.");
      return;
    }

    const updatedCar: CarDetails = {
      id: editingCarId ?? Date.now(),
      brand: String(data.get("brand")),
      model: String(data.get("model")),
      registrationNumber,
      seatingCapacity: Number(data.get("seatingCapacity")),
      carType: String(data.get("carType")),
      fuelType: String(data.get("fuelType")),
      manufacturingYear,
      frontPhoto,
      backPhoto,
      ac: carAc,
    };

    setCars((current) => editingCarId === null
      ? [...current, updatedCar]
      : current.map((car) => car.id === editingCarId ? updatedCar : car));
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
  const filteredPassengerRides = passengerRides.filter((ride) => {
    const fromMatches = passengerSearch.from
      ? ride.from.toLowerCase().includes(passengerSearch.from.toLowerCase())
      : true;
    const toMatches = passengerSearch.to
      ? ride.to.toLowerCase().includes(passengerSearch.to.toLowerCase())
      : true;
    return fromMatches && toMatches;
  });

  const passengerUpcomingRides = passengerRides.filter((ride) => passengerBookings[ride.id]);
  const passengerCompletedRides = rides.completed;
  const passengerCancelledRides = rides.rejected;

  if (screen === "signup" || screen === "otp" || screen === "login") {
    return (
      <main className="auth-page">
        <section className="auth-brand">
          <div className="brand">
            <span className="brand-mark">R</span>
            Ride Together
          </div>
          <p className="eyebrow">Shared travel made simple</p>
          <h1>Better rides.<br />Better journeys.</h1>
          <p>Plan recurring rides, manage trip requests, and travel together.</p>
        </section>

        <section className="auth-card">
          {screen === "signup" && (
            <>
              <p className="eyebrow">Get started</p>
              <h2>Create account</h2>
              <p className="auth-subtitle">Enter your details to create a Ride Together account.</p>
              <form onSubmit={submitSignup} className="auth-form">
                <div className="field-row">
                  <label>
                    First name
                    <input name="firstName" autoComplete="given-name" required />
                  </label>
                  <label>
                    Last name
                    <input name="lastName" autoComplete="family-name" required />
                  </label>
                </div>
                <label>
                  Phone
                  <input name="phone" type="tel" autoComplete="tel" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" minLength={6} autoComplete="new-password" required />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Continue</button>
              </form>
              <p className="switch-auth">Already have an account? <button type="button" onClick={() => setScreen("login")}>Log in</button></p>
            </>
          )}

          {screen === "otp" && (
            <>
              <p className="eyebrow">Verify account</p>
              <h2>Enter OTP</h2>
              <p className="auth-subtitle">Enter the 4-digit verification code sent to your phone.</p>
              <div className="demo-otp">Demo OTP: <strong>1111</strong></div>
              <form onSubmit={verifyOtp} className="auth-form">
                <label>
                  4-digit OTP
                  <input
                    value={otp}
                    onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 4))}
                    inputMode="numeric"
                    pattern="[0-9]{4}"
                    maxLength={4}
                    autoComplete="one-time-code"
                    required
                  />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Verify and continue</button>
              </form>
              <p className="switch-auth"><button type="button" onClick={() => setScreen("signup")}>Back to account details</button></p>
            </>
          )}

          {screen === "login" && (
            <>
              <p className="eyebrow">Welcome back</p>
              <h2>Log in</h2>
              <p className="auth-subtitle">Enter your email and password to continue.</p>
              <form onSubmit={submitLogin} className="auth-form">
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" autoComplete="current-password" required />
                </label>
                {formError && <p className="error">{formError}</p>}
                <button className="primary" type="submit">Log in</button>
              </form>
              <p className="switch-auth">New to Ride Together? <button type="button" onClick={() => setScreen("signup")}>Create account</button></p>
            </>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-nav">
        <div className="dashboard-nav-start">
          <button
            className="hamburger"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="brand">
            <span className="brand-mark">R</span>
            Ride Together
          </div>
        </div>

        {menuOpen && (
          <>
            <button
              className="menu-backdrop"
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            />
            <nav className="hamburger-menu" aria-label="Dashboard navigation">
              <p className="eyebrow">Navigation</p>
              <button
                type="button"
                className={dashboardMode === "rider" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("rider");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">🚗</span> Ride as Rider
              </button>
              <button
                type="button"
                className={dashboardMode === "passenger" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("passenger");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">👤</span> Ride as Passenger
              </button>
              <button
                type="button"
                className={dashboardMode === "profile" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("profile");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">⚙</span> Profile
              </button>
              <button
                type="button"
                className={dashboardMode === "cars" ? "selected" : ""}
                onClick={() => {
                  setDashboardMode("cars");
                  setMenuOpen(false);
                }}
              >
                <span aria-hidden="true">🚘</span> My Cars
              </button>
              <button
                type="button"
                className="menu-logout"
                onClick={() => {
                  setMenuOpen(false);
                  setScreen("login");
                }}
              >
                <span aria-hidden="true">↪</span> Log out
              </button>
            </nav>
          </>
        )}
      </header>

      <section className="dashboard-content">
        {dashboardMode === "cars" && (
          <section className="cars-page">
            <div className="cars-heading">
              <div>
                <p className="eyebrow">Garage</p>
                <h1>My Cars</h1>
                <p>Manage up to 2 cars for your rides.</p>
              </div>
              <button
                type="button"
                className="primary"
                disabled={cars.length >= 2}
                onClick={() => openCarModal()}
              >
                {cars.length >= 2 ? "Maximum 2 cars" : "+ Add more car"}
              </button>
            </div>

            {cars.length === 0 ? (
              <div className="empty-state">
                <p>No cars added yet.</p>
                <button type="button" className="primary" onClick={() => openCarModal()}>Add car</button>
              </div>
            ) : (
              <div className="car-cards">
                {cars.map((car) => (
                  <article className="car-detail-card" key={car.id}>
                    <div className="car-detail-heading">
                      <div>
                        <p className="eyebrow">{car.carType}</p>
                        <h2>{car.brand} {car.model}</h2>
                      </div>
                      <button type="button" className="secondary" onClick={() => openCarModal(car.id)}>Edit car details</button>
                    </div>
                    <div className="car-detail-grid">
                      <span><strong>Registration</strong>{car.registrationNumber}</span>
                      <span><strong>Seating capacity</strong>{car.seatingCapacity} seats</span>
                      <span><strong>Fuel type</strong>{car.fuelType}</span>
                      <span><strong>Manufacturing year</strong>{car.manufacturingYear}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
        {dashboardMode === "profile" && (
          <section className="profile-card">
            <p className="eyebrow">Account</p>
            <h2>Profile</h2>
            <p>Manage your Ride Together account details.</p>
            <div className="profile-details">
              <span><strong>Name</strong> Ride Together User</span>
              <span><strong>Email</strong> user@example.com</span>
              <span><strong>Phone</strong> +91 00000 00000</span>
            </div>
            <button type="button" className="secondary" onClick={() => setDashboardMode("rider")}>Back to rides</button>
          </section>
        )}
        {dashboardMode !== "profile" && dashboardMode !== "cars" && selectedRideId !== null && (
          <section className="request-page">
            <button className="back-button" type="button" onClick={() => setSelectedRideId(null)}>← Back to upcoming rides</button>
            {(() => {
              const ride = rides.upcoming.find((item) => item.id === selectedRideId);
              if (!ride) return null;
              const acceptedCount = (acceptedRequests[ride.id] ?? []).length;
              const requests = rideRequests[ride.id] ?? [];
              return (
                <>
                  <div className="request-heading">
                    <div>
                      <p className="eyebrow">Ride requests</p>
                      <h1>{ride.from} → {ride.to}</h1>
                      <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                    </div>
                    <span className={acceptedCount >= ride.slots ? "capacity-tag full" : "capacity-tag"}>
                      {acceptedCount >= ride.slots ? "Full" : `${acceptedCount}/${ride.slots} slots filled`}
                    </span>
                  </div>
                  {requests.length === 0 ? (
                    <div className="empty-state">No pending requests for this ride.</div>
                  ) : (
                    <div className="request-list">
                      {requests.map((request) => (
                        <article className="request-card" key={request.id}>
                          <div className="request-avatar">{request.name[0]}</div>
                          <div>
                            <h2>{request.name}</h2>
                            <p>{request.phone}</p>
                          </div>
                          <div className="request-actions">
                            <button
                              type="button"
                              className="accept-button"
                              disabled={acceptedCount >= ride.slots}
                              onClick={() => acceptRequest(ride.id, request)}
                            >
                              Accept
                            </button>
                            <button type="button" className="reject-button" onClick={() => rejectRequest(ride.id, request.id)}>Reject</button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </section>
        )}
        {dashboardMode !== "profile" && dashboardMode !== "cars" && selectedRideId === null && (
          <>
            {dashboardMode === "passenger" ? (
              <>
                <div className="dashboard-heading">
                  <div>
                    <p className="eyebrow">Passenger view</p>
                    <h1>Find a ride</h1>
                    <p>Search available rides and manage your booking requests.</p>
                  </div>
                </div>

                <form className="passenger-search" onSubmit={(event) => event.preventDefault()}>
                  <label>
                    From
                    <input
                      value={passengerSearch.from}
                      onChange={(event) => setPassengerSearch((current) => ({ ...current, from: event.target.value }))}
                      placeholder="Enter starting location"
                    />
                  </label>
                  <label>
                    To
                    <input
                      value={passengerSearch.to}
                      onChange={(event) => setPassengerSearch((current) => ({ ...current, to: event.target.value }))}
                      placeholder="Enter destination"
                    />
                  </label>
                  <button className="primary" type="submit">Search rides</button>
                </form>

                <section className="available-rides">
                  <div className="section-heading">
                    <div>
                      <p className="eyebrow">All rides</p>
                      <h2>Available rides</h2>
                    </div>
                    <span>{filteredPassengerRides.length} rides</span>
                  </div>
                  {filteredPassengerRides.length === 0 ? (
                    <div className="empty-state">No rides match your search.</div>
                  ) : (
                    <div className="passenger-ride-grid">
                      {filteredPassengerRides.map((ride) => {
                        const bookingStatus = passengerBookings[ride.id];
                        return (
                          <article className="passenger-ride-card" key={ride.id}>
                            <div className="passenger-route">
                              <span>{ride.from}</span>
                              <strong>→</strong>
                              <span>{ride.to}</span>
                            </div>
                            <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                            <div className="passenger-ride-details">
                              <span>Seats: {ride.slots}</span>
                              <strong>₹{ride.price}</strong>
                            </div>
                            {bookingStatus === "accepted" ? (
                              <button className="booking-status accepted" type="button" disabled>Accepted</button>
                            ) : bookingStatus === "pending" ? (
                              <div className="pending-actions">
                                <button className="booking-status pending" type="button" disabled>Pending</button>
                                <button className="confirm-demo" type="button" onClick={() => confirmRideRequest(ride.id)}>
                                  Confirm request
                                </button>
                              </div>
                            ) : (
                              <button className="primary" type="button" onClick={() => sendRideRequest(ride.id)}>Send request</button>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>

                <div className="tabs passenger-tabs" role="tablist" aria-label="Passenger ride status">
                  {(["upcoming", "completed", "cancelled"] as PassengerTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={passengerTab === tab}
                      className={passengerTab === tab ? "active" : ""}
                      onClick={() => setPassengerTab(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      <span>
                        {tab === "upcoming"
                          ? passengerUpcomingRides.length
                          : tab === "completed"
                            ? passengerCompletedRides.length
                            : passengerCancelledRides.length}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="ride-list" role="tabpanel">
                  {(passengerTab === "upcoming"
                    ? passengerUpcomingRides
                    : passengerTab === "completed"
                      ? passengerCompletedRides
                      : passengerCancelledRides
                  ).map((ride) => (
                    <article className="ride-card" key={ride.id}>
                      <div className="route-icon" aria-hidden="true">↗</div>
                      <div className="ride-route">
                        <h2>{ride.from} <span>→</span> {ride.to}</h2>
                        <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                      </div>
                      <div className="ride-card-end">
                        <strong>₹{ride.price}</strong>
                        {passengerTab === "upcoming" && (
                          <span className={`ride-status ${passengerBookings[ride.id]}`}>
                            {passengerBookings[ride.id] === "accepted" ? "Accepted" : "Pending"}
                          </span>
                        )}
                        {passengerTab === "completed" && <span className="ride-status completed">Completed</span>}
                        {passengerTab === "cancelled" && <span className="ride-status rejected">Cancelled</span>}
                      </div>
                    </article>
                  ))}
                  {((passengerTab === "upcoming" && passengerUpcomingRides.length === 0)
                    || (passengerTab === "completed" && passengerCompletedRides.length === 0)
                    || (passengerTab === "cancelled" && passengerCancelledRides.length === 0)) && (
                    <div className="empty-state">No rides in this category.</div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="dashboard-heading">
                  <div>
                    <p className="eyebrow">Rider view</p>
                    <h1>Ride dashboard</h1>
                    <p>Manage upcoming, completed, and rejected rides.</p>
                  </div>
                  <div className="dashboard-actions">
                    <button className="secondary car-button" type="button" onClick={() => openCarModal()}>
                      <span aria-hidden="true">🚗</span> Car
                    </button>
                    <button className="primary add-button" type="button" onClick={openRideModal}>
                      <span aria-hidden="true">＋</span> Add ride
                    </button>
                  </div>
                </div>

                <div className="tabs" role="tablist" aria-label="Ride status">
                  {(["upcoming", "accepted", "completed", "rejected"] as RideTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className={activeTab === tab ? "active" : ""}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      <span>
                        {tab === "accepted"
                          ? rides.upcoming.filter((ride) => (acceptedRequests[ride.id] ?? []).length > 0).length
                          : rides[tab].length}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="ride-list" role="tabpanel">
                  {rides[activeTab].length === 0 ? (
                    <div className="empty-state">No rides in this category.</div>
                  ) : activeTab === "accepted" ? (
                    rides.upcoming
                      .filter((ride) => (acceptedRequests[ride.id] ?? []).length > 0)
                      .map((ride) => (
                        <article className="ride-card" key={ride.id}>
                          <div className="route-icon" aria-hidden="true">✓</div>
                          <div className="ride-route">
                            <h2>{ride.from} <span>→</span> {ride.to}</h2>
                            <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                            <p className="accepted-names">
                              Accepted: {(acceptedRequests[ride.id] ?? []).map((request) => request.name).join(", ")}
                            </p>
                          </div>
                          <span className={(acceptedRequests[ride.id] ?? []).length >= ride.slots ? "ride-status full" : "ride-status upcoming"}>
                            {(acceptedRequests[ride.id] ?? []).length >= ride.slots ? "Full" : "Accepted"}
                          </span>
                        </article>
                      ))
                  ) : (
                    rides[activeTab].map((ride) => (
                      <article
                        className={`ride-card${activeTab === "upcoming" ? " clickable" : ""}`}
                        key={ride.id}
                        onClick={activeTab === "upcoming" ? () => setSelectedRideId(ride.id) : undefined}
                      >
                        <div className="route-icon" aria-hidden="true">↗</div>
                        <div className="ride-route">
                          <h2>{ride.from} <span>→</span> {ride.to}</h2>
                          <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                        </div>
                        <div className="ride-card-end">
                          {activeTab === "upcoming" && (
                            <span className="request-count">{rideRequests[ride.id]?.length ?? 0} requests</span>
                          )}
                          {(acceptedRequests[ride.id]?.length ?? 0) >= ride.slots && (
                            <span className="ride-status full">Full</span>
                          )}
                          {activeTab === "upcoming" && (acceptedRequests[ride.id]?.length ?? 0) < ride.slots && (
                            <span className={`ride-status ${activeTab}`}>{activeTab}</span>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </>
            )}
          </>
        )}
      </section>

      {showRideModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowRideModal(false)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ride-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow">New journey</p>
                <h2 id="ride-modal-title">Add ride</h2>
              </div>
              <button className="close-button" type="button" aria-label="Close" onClick={() => setShowRideModal(false)}>×</button>
            </div>

            <form onSubmit={addRide} className="ride-form">
              <label>
                Select car
                <select
                  name="carId"
                  value={selectedRideCarId}
                  onChange={(event) => setSelectedRideCarId(event.target.value === "" ? "" : Number(event.target.value))}
                  required
                >
                  <option value="" disabled>Select an added car</option>
                  {cars.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.brand} {car.model} · {car.registrationNumber}
                    </option>
                  ))}
                </select>
              </label>

              {cars.length === 0 && (
                <p className="empty-state compact-empty">
                  Add a car before creating a ride.
                  <button type="button" onClick={() => { setShowRideModal(false); openCarModal(); }}>Add car</button>
                </p>
              )}

              {selectedRideCarId !== "" && (
                <>
              <div className="field-row">
                <label>
                  From
                  <select name="from" defaultValue="Ahmedabad" required>
                    {locations.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </label>
                <label>
                  Destination
                  <select name="to" defaultValue="Gandhinagar" required>
                    {locations.map((location) => <option key={location}>{location}</option>)}
                  </select>
                </label>
              </div>
              <div className="field-row">
                <label>
                  Start time
                  <input name="startTime" type="time" required />
                </label>
                <label>
                  Price
                  <input name="price" type="number" min="1" step="1" defaultValue="500" required />
                </label>
              </div>
              <div className="field-row">
                <label>
                  Start date
                  <input name="startDate" type="date" required />
                </label>
                <label>
                  End date <span className="optional-label">(optional)</span>
                  <input name="endDate" type="date" />
                </label>
              </div>
              <fieldset className="weekday-fieldset">
                <legend>Week days</legend>
                <div className="weekday-options">
                  {weekdays.map((day) => (
                    <label key={day} className="weekday-checkbox">
                      <input
                        type="checkbox"
                        checked={selectedWeekdays.includes(day)}
                        onChange={(event) => {
                          setSelectedWeekdays((current) => event.target.checked
                            ? [...current, day]
                            : current.filter((selectedDay) => selectedDay !== day));
                        }}
                      />
                      <span>{day.slice(0, 3)}</span>
                    </label>
                  ))}
                </div>
                <input
                  className="selected-weekdays"
                  aria-label="Selected week days"
                  value={selectedWeekdays.join(", ")}
                  placeholder="Selected days will appear here"
                  readOnly
                />
              </fieldset>
              <div className="field-row">
                <label>
                  Available slots
                  <input name="slots" type="number" min="1" max="4" step="1" defaultValue="1" required />
                </label>
                <div className="ac-checkbox">
                  <span>Air conditioning</span>
                  <label>
                    <input name="ac" type="checkbox" />
                    <span>AC</span>
                  </label>
                  <span className="ac-default">Unchecked = Non-AC</span>
                </div>
              </div>
              {formError && <p className="error">{formError}</p>}
              <div className="modal-actions">
                <button className="secondary" type="button" onClick={() => { setFormError(""); setShowRideModal(false); }}>Cancel</button>
                <button className="primary" type="submit">Add ride</button>
              </div>
                </>
              )}
            </form>
          </section>
        </div>
      )}

      {showCarModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowCarModal(false)}>
          <section
            className="modal car-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="car-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="eyebrow">Vehicle details</p>
                <h2 id="car-modal-title">Add car</h2>
              </div>
              <button className="close-button" type="button" aria-label="Close" onClick={() => setShowCarModal(false)}>×</button>
            </div>

            <form onSubmit={saveCarDetails} className="ride-form" key={editingCarId ?? "new"}>
              <div className="field-row">
                <label>
                  Car photo - Front
                  <input
                    type="file"
                    accept="image/*"
                    required={!frontPhoto}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      setFrontPhoto(file ? URL.createObjectURL(file) : "");
                    }}
                  />
                </label>
                <label>
                  Car photo - Back
                  <input
                    type="file"
                    accept="image/*"
                    required={!backPhoto}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      setBackPhoto(file ? URL.createObjectURL(file) : "");
                    }}
                  />
                </label>
              </div>

              {frontPhoto && backPhoto && (
                <div className="car-photo-preview">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={frontPhoto} alt="Front of car" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={backPhoto} alt="Back of car" />
                </div>
              )}

              <div className="field-row">
                <label>
                  Car brand
                  <select
                    name="brand"
                    value={carBrand}
                    onChange={(event) => setCarBrand(event.target.value)}
                    required
                  >
                    {carBrands.map((brand) => <option key={brand}>{brand}</option>)}
                  </select>
                </label>
                <label>
                  Car model
                  <select
                    name="model"
                    defaultValue={cars.find((car) => car.id === editingCarId)?.model}
                    required
                  >
                    {(carModels[carBrand] ?? []).map((model) => <option key={model}>{model}</option>)}
                  </select>
                </label>
              </div>

              <div className="field-row">
                <label>
                  Registration number
                  <input
                    name="registrationNumber"
                    defaultValue={cars.find((car) => car.id === editingCarId)?.registrationNumber}
                    placeholder="e.g. GJ01AB1234"
                    required
                  />
                </label>
                <label>
                  Seating capacity
                  <select
                    name="seatingCapacity"
                    defaultValue={cars.find((car) => car.id === editingCarId)?.seatingCapacity}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6].map((capacity) => <option key={capacity}>{capacity}</option>)}
                  </select>
                </label>
              </div>

              <div className="field-row">
                <label>
                  Car type
                  <select
                    name="carType"
                    defaultValue={cars.find((car) => car.id === editingCarId)?.carType}
                    required
                  >
                    {carTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </label>
                <label>
                  Fuel type
                  <select
                    name="fuelType"
                    defaultValue={cars.find((car) => car.id === editingCarId)?.fuelType}
                    required
                  >
                    {fuelTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </label>
              </div>

              <label>
                Manufacturing year
                <input
                  name="manufacturingYear"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear()}
                  defaultValue={cars.find((car) => car.id === editingCarId)?.manufacturingYear}
                  required
                />
              </label>

              <label className="car-ac-checkbox">
                <input
                  type="checkbox"
                  checked={carAc}
                  onChange={(event) => setCarAc(event.target.checked)}
                />
                <span>AC car</span>
                <small>Unchecked = Non-AC</small>
              </label>

              {formError && <p className="error">{formError}</p>}
              <div className="modal-actions">
                <button className="secondary" type="button" onClick={() => { setFormError(""); setShowCarModal(false); }}>Cancel</button>
                <button className="primary" type="submit">Save car</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
