import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly vehicles = inject(VehicleService).vehicles;

  protected readonly featuredVehicles = computed(() =>
    this.vehicles().filter((vehicle) => vehicle.featured),
  );
}
