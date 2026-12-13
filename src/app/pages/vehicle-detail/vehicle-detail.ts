import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { fallbackVehicleImage } from '../../models/vehicle';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [RouterLink],
  selector: 'app-vehicle-detail',
  styleUrl: './vehicle-detail.scss',
  templateUrl: './vehicle-detail.html',
})
export class VehicleDetail {
  private readonly vehicles = inject(VehicleService).vehicles;
  private readonly routeParams = toSignal(inject(ActivatedRoute).paramMap);

  protected readonly fallbackImage = fallbackVehicleImage;
  protected readonly vehicle = computed(() => {
    const id = this.routeParams()?.get('id');
    return this.vehicles().find((vehicle) => vehicle.id === id);
  });
}
