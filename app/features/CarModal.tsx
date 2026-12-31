"use client";

import { FormEvent } from "react";
import { carBrands, carModels, carTypes, fuelTypes } from "./data";
import { CarDetails } from "./types";

type Props = {
  cars: CarDetails[];
  editingCarId: number | null;
  formError: string;
  carAc: boolean;
  carBrand: string;
  frontPhoto: string;
  backPhoto: string;
  setCarAc: (ac: boolean) => void;
  setCarBrand: (brand: string) => void;
  setFrontPhoto: (photo: string) => void;
  setBackPhoto: (photo: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export default function CarModal({ cars, editingCarId, formError, carAc, carBrand, frontPhoto, backPhoto, setCarAc, setCarBrand, setFrontPhoto, setBackPhoto, onSubmit, onClose }: Props) {
  const car = cars.find((item) => item.id === editingCarId);
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal car-modal" role="dialog" aria-modal="true" aria-labelledby="car-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading"><div><p className="eyebrow">Vehicle details</p><h2 id="car-modal-title">Add car</h2></div><button className="close-button" type="button" aria-label="Close" onClick={onClose}>×</button></div>
        <form onSubmit={onSubmit} className="ride-form" key={editingCarId ?? "new"}>
          <div className="field-row">
            <label>Car photo - Front<input type="file" accept="image/*" required={!frontPhoto} onChange={(event) => { const file = event.target.files?.[0]; setFrontPhoto(file ? URL.createObjectURL(file) : ""); }} /></label>
            <label>Car photo - Back<input type="file" accept="image/*" required={!backPhoto} onChange={(event) => { const file = event.target.files?.[0]; setBackPhoto(file ? URL.createObjectURL(file) : ""); }} /></label>
          </div>
          {frontPhoto && backPhoto && <div className="car-photo-preview"><img src={frontPhoto} alt="Front of car" /><img src={backPhoto} alt="Back of car" /></div>}
          <div className="field-row">
            <label>Car brand<select name="brand" value={carBrand} onChange={(event) => setCarBrand(event.target.value)} required>{carBrands.map((brand) => <option key={brand}>{brand}</option>)}</select></label>
            <label>Car model<select name="model" defaultValue={car?.model} required>{(carModels[carBrand] ?? []).map((model) => <option key={model}>{model}</option>)}</select></label>
          </div>
          <div className="field-row">
            <label>Registration number<input name="registrationNumber" defaultValue={car?.registrationNumber} placeholder="e.g. GJ01AB1234" required /></label>
            <label>Seating capacity<select name="seatingCapacity" defaultValue={car?.seatingCapacity} required>{[1, 2, 3, 4, 5, 6].map((capacity) => <option key={capacity}>{capacity}</option>)}</select></label>
          </div>
          <div className="field-row">
            <label>Car type<select name="carType" defaultValue={car?.carType} required>{carTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label>Fuel type<select name="fuelType" defaultValue={car?.fuelType} required>{fuelTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
          </div>
          <label>Manufacturing year<input name="manufacturingYear" type="number" min="1900" max={new Date().getFullYear()} defaultValue={car?.manufacturingYear} required /></label>
          <label className="car-ac-checkbox"><input type="checkbox" checked={carAc} onChange={(event) => setCarAc(event.target.checked)} /><span>AC car</span><small>Unchecked = Non-AC</small></label>
          {formError && <p className="error">{formError}</p>}
          <div className="modal-actions"><button className="secondary" type="button" onClick={onClose}>Cancel</button><button className="primary" type="submit">Save car</button></div>
        </form>
      </section>
    </div>
  );
}
