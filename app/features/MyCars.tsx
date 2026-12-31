"use client";

import { CarDetails } from "./types";

type Props = {
  cars: CarDetails[];
  openCarModal: (carId?: number) => void;
};

export default function MyCars({ cars, openCarModal }: Props) {
  return (
    <section className="cars-page">
      <div className="cars-heading">
        <div><p className="eyebrow">Garage</p><h1>My Cars</h1><p>Manage up to 2 cars for your rides.</p></div>
        <button type="button" className="primary" disabled={cars.length >= 2} onClick={() => openCarModal()}>
          {cars.length >= 2 ? "Maximum 2 cars" : "+ Add more car"}
        </button>
      </div>
      {cars.length === 0 ? (
        <div className="empty-state"><p>No cars added yet.</p><button type="button" className="primary" onClick={() => openCarModal()}>Add car</button></div>
      ) : (
        <div className="car-cards">
          {cars.map((car) => (
            <article className="car-detail-card" key={car.id}>
              <div className="car-detail-heading">
                <div><p className="eyebrow">{car.carType}</p><h2>{car.brand} {car.model}</h2></div>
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
  );
}
