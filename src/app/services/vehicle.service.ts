import { Injectable, signal } from '@angular/core';
import vehicles from '../data/vehicles.json';
import { fallbackVehicleImage, type Vehicle } from '../models/vehicle';

const registrationsKey = 'vehiculos-registrados';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly vehicleList = signal<readonly Vehicle[]>(vehicles);
  readonly vehicles = this.vehicleList.asReadonly();

  constructor() {
    try {
      this.vehicleList.set([...vehicles, ...this.loadRegisteredVehicles()]);
    } catch {
      // El catálogo original sigue disponible si falla el almacenamiento.
    }
  }

  addVehicle(vehicle: Vehicle): boolean {
    try {
      const registeredVehicles = this.loadRegisteredVehicles();
      const currentVehicles = [...vehicles, ...registeredVehicles];

      if (currentVehicles.some((item) => item.id === vehicle.id)) {
        return false;
      }

      localStorage.setItem(registrationsKey, JSON.stringify([...registeredVehicles, vehicle]));
      this.vehicleList.set([...currentVehicles, vehicle]);
      return true;
    } catch {
      return false;
    }
  }

  private loadRegisteredVehicles(): Vehicle[] {
    const saved = localStorage.getItem(registrationsKey);
    const records: unknown = JSON.parse(saved ?? '[]');
    if (!Array.isArray(records)) {
      throw new Error('Las inscripciones guardadas deben ser un array.');
    }

    return records.map((vehicle: Vehicle) => ({
      ...vehicle,
      image:
        typeof vehicle.image === 'string' && vehicle.image ? vehicle.image : fallbackVehicleImage,
    }));
  }
}
