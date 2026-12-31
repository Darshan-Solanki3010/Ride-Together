"use client";

import { FormEvent } from "react";
import { locations, weekdays } from "./data";
import { CarDetails } from "./types";

type Props = {
  cars: CarDetails[];
  formError: string;
  selectedCarId: number | "";
  selectedWeekdays: string[];
  setSelectedCarId: (id: number | "") => void;
  setSelectedWeekdays: (days: string[]) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
  onAddCar: () => void;
};

export default function AddRideModal({ cars, formError, selectedCarId, selectedWeekdays, setSelectedCarId, setSelectedWeekdays, onSubmit, onClose, onAddCar }: Props) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="ride-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading"><div><p className="eyebrow">New journey</p><h2 id="ride-modal-title">Add ride</h2></div><button className="close-button" type="button" aria-label="Close" onClick={onClose}>×</button></div>
        <form onSubmit={onSubmit} className="ride-form">
          <label>Select car<select name="carId" value={selectedCarId} onChange={(event) => setSelectedCarId(event.target.value === "" ? "" : Number(event.target.value))} required>
            <option value="" disabled>Select an added car</option>
            {cars.map((car) => <option key={car.id} value={car.id}>{car.brand} {car.model} · {car.registrationNumber}</option>)}
          </select></label>
          {cars.length === 0 && <p className="empty-state compact-empty">Add a car before creating a ride.<button type="button" onClick={onAddCar}>Add car</button></p>}
          {selectedCarId !== "" && (
            <>
              <div className="field-row">
                <label>From<select name="from" defaultValue="Ahmedabad" required>{locations.map((location) => <option key={location}>{location}</option>)}</select></label>
                <label>Destination<select name="to" defaultValue="Gandhinagar" required>{locations.map((location) => <option key={location}>{location}</option>)}</select></label>
              </div>
              <div className="field-row">
                <label>Start time<input name="startTime" type="time" required /></label>
                <label>Price<input name="price" type="number" min="1" step="1" defaultValue="500" required /></label>
              </div>
              <div className="field-row">
                <label>Start date<input name="startDate" type="date" required /></label>
                <label>End date <span className="optional-label">(optional)</span><input name="endDate" type="date" /></label>
              </div>
              <fieldset className="weekday-fieldset">
                <legend>Week days</legend>
                <div className="weekday-options">
                  {weekdays.map((day) => (
                    <label key={day} className="weekday-checkbox">
                      <input type="checkbox" checked={selectedWeekdays.includes(day)} onChange={(event) => setSelectedWeekdays(event.target.checked ? [...selectedWeekdays, day] : selectedWeekdays.filter((selectedDay) => selectedDay !== day))} />
                      <span>{day.slice(0, 3)}</span>
                    </label>
                  ))}
                </div>
                <input className="selected-weekdays" aria-label="Selected week days" value={selectedWeekdays.join(", ")} placeholder="Selected days will appear here" readOnly />
              </fieldset>
              <div className="field-row">
                <label>Available slots<input name="slots" type="number" min="1" max="4" step="1" defaultValue="1" required /></label>
                <div className="ac-checkbox"><span>Air conditioning</span><label><input name="ac" type="checkbox" /><span>AC</span></label><span className="ac-default">Unchecked = Non-AC</span></div>
              </div>
              {formError && <p className="error">{formError}</p>}
              <div className="modal-actions"><button className="secondary" type="button" onClick={onClose}>Cancel</button><button className="primary" type="submit">Add ride</button></div>
            </>
          )}
        </form>
      </section>
    </div>
  );
}
