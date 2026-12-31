"use client";

import { PassengerBookingStatus, PassengerTab, Ride } from "./types";

type Props = {
  rides: Ride[];
  passengerTab: PassengerTab;
  passengerSearch: { from: string; to: string };
  passengerBookings: Record<number, PassengerBookingStatus>;
  completedRides: Ride[];
  cancelledRides: Ride[];
  setPassengerTab: (tab: PassengerTab) => void;
  setPassengerSearch: (search: { from: string; to: string }) => void;
  sendRideRequest: (rideId: number) => void;
  confirmRideRequest: (rideId: number) => void;
};

export default function PassengerDashboard({ rides, passengerTab, passengerSearch, passengerBookings, completedRides, cancelledRides, setPassengerTab, setPassengerSearch, sendRideRequest, confirmRideRequest }: Props) {
  const filteredRides = rides.filter((ride) => (
    (!passengerSearch.from || ride.from.toLowerCase().includes(passengerSearch.from.toLowerCase())) &&
    (!passengerSearch.to || ride.to.toLowerCase().includes(passengerSearch.to.toLowerCase()))
  ));
  const upcomingRides = rides.filter((ride) => passengerBookings[ride.id]);
  const tabRides = passengerTab === "upcoming" ? upcomingRides : passengerTab === "completed" ? completedRides : cancelledRides;
  return (
    <>
      <div className="dashboard-heading">
        <div><p className="eyebrow">Passenger view</p><h1>Find a ride</h1><p>Search available rides and manage your booking requests.</p></div>
      </div>
      <form className="passenger-search" onSubmit={(event) => event.preventDefault()}>
        <label>From<input value={passengerSearch.from} onChange={(event) => setPassengerSearch({ ...passengerSearch, from: event.target.value })} placeholder="Enter starting location" /></label>
        <label>To<input value={passengerSearch.to} onChange={(event) => setPassengerSearch({ ...passengerSearch, to: event.target.value })} placeholder="Enter destination" /></label>
        <button className="primary" type="submit">Search rides</button>
      </form>
      <section className="available-rides">
        <div className="section-heading"><div><p className="eyebrow">All rides</p><h2>Available rides</h2></div><span>{filteredRides.length} rides</span></div>
        {filteredRides.length === 0 ? <div className="empty-state">No rides match your search.</div> : (
          <div className="passenger-ride-grid">
            {filteredRides.map((ride) => {
              const status = passengerBookings[ride.id];
              return (
                <article className="passenger-ride-card" key={ride.id}>
                  <div className="passenger-route"><span>{ride.from}</span><strong>→</strong><span>{ride.to}</span></div>
                  <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                  <div className="passenger-ride-details"><span>Seats: {ride.slots}</span><strong>₹{ride.price}</strong></div>
                  {status === "accepted" ? <button className="booking-status accepted" type="button" disabled>Accepted</button> :
                    status === "pending" ? <div className="pending-actions"><button className="booking-status pending" type="button" disabled>Pending</button><button className="confirm-demo" type="button" onClick={() => confirmRideRequest(ride.id)}>Confirm request</button></div> :
                      <button className="primary" type="button" onClick={() => sendRideRequest(ride.id)}>Send request</button>}
                </article>
              );
            })}
          </div>
        )}
      </section>
      <div className="tabs passenger-tabs" role="tablist" aria-label="Passenger ride status">
        {(["upcoming", "completed", "cancelled"] as PassengerTab[]).map((tab) => (
          <button key={tab} type="button" role="tab" aria-selected={passengerTab === tab} className={passengerTab === tab ? "active" : ""} onClick={() => setPassengerTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}<span>{tab === "upcoming" ? upcomingRides.length : tab === "completed" ? completedRides.length : cancelledRides.length}</span>
          </button>
        ))}
      </div>
      <div className="ride-list" role="tabpanel">
        {tabRides.map((ride) => (
          <article className="ride-card" key={ride.id}>
            <div className="route-icon" aria-hidden="true">↗</div>
            <div className="ride-route"><h2>{ride.from} <span>→</span> {ride.to}</h2><p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p></div>
            <div className="ride-card-end">
              <strong>₹{ride.price}</strong>
              {passengerTab === "upcoming" && <span className={`ride-status ${passengerBookings[ride.id]}`}>{passengerBookings[ride.id] === "accepted" ? "Accepted" : "Pending"}</span>}
              {passengerTab === "completed" && <span className="ride-status completed">Completed</span>}
              {passengerTab === "cancelled" && <span className="ride-status rejected">Cancelled</span>}
            </div>
          </article>
        ))}
        {tabRides.length === 0 && <div className="empty-state">No rides in this category.</div>}
      </div>
    </>
  );
}
