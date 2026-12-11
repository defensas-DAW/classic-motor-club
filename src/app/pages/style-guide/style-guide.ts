import { Component, inject } from '@angular/core';
import { VehicleService } from '../../services/vehicle.service';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';

@Component({
  imports: [VehicleCard],
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide {
  protected readonly exampleVehicle = inject(VehicleService).vehicles()[0];
}
