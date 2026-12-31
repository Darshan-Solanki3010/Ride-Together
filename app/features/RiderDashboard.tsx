"use client";

import { Ride, RideRequest, RideTab } from "./types";

type Props = {
  rides: Record<RideTab, Ride[]>;
  rideRequests: Record<number, RideRequest[]>;
  acceptedRequests: Record<number, RideRequest[]>;
  activeTab: RideTab;
  setActiveTab: (tab: RideTab) => void;
  openRideModal: () => void;
  openCarModal: () => void;
  setSelectedRideId: (id: number) => void;
};

export default function RiderDashboard({ rides, rideRequests, acceptedRequests, activeTab, setActiveTab, openRideModal, openCarModal, setSelectedRideId }: Props) {
  return (
    <>
      <div className="dashboard-heading">
        <div><p className="eyebrow">Rider view</p><h1>Ride dashboard</h1><p>Manage upcoming, completed, and rejected rides.</p></div>
        <div className="dashboard-actions">
          <button className="secondary car-button" type="button" onClick={openCarModal}><span aria-hidden="true">🚗</span> Car</button>
          <button className="primary add-button" type="button" onClick={openRideModal}><span aria-hidden="true">＋</span> Add ride</button>
        </div>
      </div>
      <div className="tabs" role="tablist" aria-label="Ride status">
        {(["upcoming", "accepted", "completed", "rejected"] as RideTab[]).map((tab) => (
          <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            <span>{tab === "accepted" ? rides.upcoming.filter((ride) => (acceptedRequests[ride.id] ?? []).length > 0).length : rides[tab].length}</span>
          </button>
        ))}
      </div>
      <div className="ride-list" role="tabpanel">
        {rides[activeTab].length === 0 && activeTab !== "accepted" ? (
          <div className="empty-state">No rides in this category.</div>
        ) : activeTab === "accepted" ? (
          rides.upcoming.filter((ride) => (acceptedRequests[ride.id] ?? []).length > 0).length === 0 ? (
            <div className="empty-state">No rides in this category.</div>
          ) : rides.upcoming.filter((ride) => (acceptedRequests[ride.id] ?? []).length > 0).map((ride) => (
            <article className="ride-card" key={ride.id}>
              <div className="route-icon" aria-hidden="true">✓</div>
              <div className="ride-route">
                <h2>{ride.from} <span>→</span> {ride.to}</h2>
                <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
                <p className="accepted-names">Accepted: {(acceptedRequests[ride.id] ?? []).map((request) => request.name).join(", ")}</p>
              </div>
              <span className={(acceptedRequests[ride.id] ?? []).length >= ride.slots ? "ride-status full" : "ride-status upcoming"}>
                {(acceptedRequests[ride.id] ?? []).length >= ride.slots ? "Full" : "Accepted"}
              </span>
            </article>
          ))
        ) : rides[activeTab].map((ride) => (
          <article className={`ride-card${activeTab === "upcoming" ? " clickable" : ""}`} key={ride.id} onClick={activeTab === "upcoming" ? () => setSelectedRideId(ride.id) : undefined}>
            <div className="route-icon" aria-hidden="true">↗</div>
            <div className="ride-route">
              <h2>{ride.from} <span>→</span> {ride.to}</h2>
              <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
            </div>
            <div className="ride-card-end">
              {activeTab === "upcoming" && <span className="request-count">{rideRequests[ride.id]?.length ?? 0} requests</span>}
              {(acceptedRequests[ride.id]?.length ?? 0) >= ride.slots && <span className="ride-status full">Full</span>}
              {activeTab === "upcoming" && (acceptedRequests[ride.id]?.length ?? 0) < ride.slots && <span className={`ride-status ${activeTab}`}>{activeTab}</span>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
