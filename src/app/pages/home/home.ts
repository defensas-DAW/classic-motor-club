import { Component, inject } from '@angular/core';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [VehicleCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly featuredVehicles = inject(VehicleService).getFeaturedVehicles();
}
