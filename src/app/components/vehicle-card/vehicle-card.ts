import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fallbackVehicleImage, type Vehicle } from '../../models/vehicle';

@Component({
  imports: [RouterLink],
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
  protected readonly fallbackImage = fallbackVehicleImage;
}
