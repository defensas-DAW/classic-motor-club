import { Injectable, Signal, signal } from '@angular/core';
import vehicles from '../data/vehicles.json';
import type { Vehicle } from '../models/vehicle';

const registrationsKey = 'vehiculos-registrados';

@Injectable({ providedIn: 'root' })
export class VehicleService {

  private readonly vehicleList = signal<readonly Vehicle[]>([
    ...vehicles,
    ...this.loadRegisteredVehicles(),
  ]);
  readonly vehicles = this.vehicleList.asReadonly();

  addVehicle(vehicle: Vehicle): boolean {
    const currentVehicles = this.vehicleList();

    if (currentVehicles.some(v => v.id === vehicle.id)) {
      return false;
    }

    const registeredVehicles = [
      ...currentVehicles.slice(vehicles.length),
      vehicle
    ];

    try {
      localStorage.setItem(registrationsKey, JSON.stringify(registeredVehicles));
      this.vehicleList.set([...currentVehicles, vehicle]);
      return true;
    } catch {
      return false;
    }
  }

  private loadRegisteredVehicles(): Vehicle[] {
    const saved = localStorage.getItem(registrationsKey);
    return saved ? JSON.parse(saved) : [];
  }
}
