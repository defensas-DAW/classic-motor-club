import { Component, input } from '@angular/core';
import type { Vehicle } from '../../models/vehicle';

@Component({
  imports: [],
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
}
