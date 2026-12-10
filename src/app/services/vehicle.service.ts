import { Injectable } from '@angular/core';
import vehicles from '../data/vehicles.json';
import type { Vehicle } from '../models/vehicle';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  getVehicles(): Vehicle[] {
    return vehicles;
  }

  getFeaturedVehicles(): Vehicle[] {
    return vehicles.filter((vehicle) => vehicle.featured);
  }

  getVehicleById(id: string): Vehicle | undefined {
    return vehicles.find((vehicle) => vehicle.id === id);
  }
}
