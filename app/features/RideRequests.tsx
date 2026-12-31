"use client";

import { CarDetails, Ride, RideRequest } from "./types";

type Props = {
  ride: Ride;
  requests: RideRequest[];
  acceptedRequests: RideRequest[];
  car?: CarDetails;
  onBack: () => void;
  acceptRequest: (rideId: number, request: RideRequest) => void;
  rejectRequest: (rideId: number, requestId: number) => void;
};

export default function RideRequests({ ride, requests, acceptedRequests, car, onBack, acceptRequest, rejectRequest }: Props) {
  const acceptedCount = acceptedRequests.length;
  return (
    <section className="request-page">
      <button className="back-button" type="button" onClick={onBack}>← Back to upcoming rides</button>
      <div className="request-heading">
        <div>
          <p className="eyebrow">Ride requests</p>
          <h1>{ride.from} → {ride.to}</h1>
          <p>{ride.weekday} · {ride.startTime} · {ride.startDate}{ride.endDate ? ` to ${ride.endDate}` : ""}</p>
        </div>
        <span className={acceptedCount >= ride.slots ? "capacity-tag full" : "capacity-tag"}>
          {acceptedCount}/{ride.slots} {acceptedCount >= ride.slots ? "Full" : "filled"}
        </span>
      </div>
      <div className="trip-details">
        <span><strong>Price</strong>₹{ride.price}</span>
        <span><strong>AC</strong>{ride.ac ? "AC" : "Non-AC"}</span>
        <span><strong>Seats</strong>{ride.slots}</span>
        {car && <span><strong>Car</strong>{car.brand} {car.model}</span>}
        {car && <span><strong>Registration</strong>{car.registrationNumber}</span>}
        {car && <span><strong>Capacity</strong>{car.seatingCapacity} seats</span>}
      </div>
      <section className="accepted-passengers">
        <h2>Accepted passengers</h2>
        {acceptedRequests.length === 0 ? (
          <p>No passengers accepted yet.</p>
        ) : (
          acceptedRequests.map((request) => (
            <article className="accepted-passenger" key={request.id}>
              <div className="request-avatar">{request.name[0]}</div>
              <div><h3>{request.name}</h3><p>{request.phone}</p></div>
              <span className="ride-status completed">Accepted</span>
            </article>
          ))
        )}
      </section>
      {requests.length === 0 ? (
        <div className="empty-state">No pending requests for this ride.</div>
      ) : (
        <div className="request-list">
          {requests.map((request) => (
            <article className="request-card" key={request.id}>
              <div className="request-avatar">{request.name[0]}</div>
              <div><h2>{request.name}</h2><p>{request.phone}</p></div>
              <div className="request-actions">
                <button type="button" className="accept-button" disabled={acceptedCount >= ride.slots} onClick={() => acceptRequest(ride.id, request)}>Accept</button>
                <button type="button" className="reject-button" onClick={() => rejectRequest(ride.id, request.id)}>Reject</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
