import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [AsyncPipe],
  selector: 'app-vehicle-detail',
  styleUrl: './vehicle-detail.scss',
  templateUrl: './vehicle-detail.html',
})
export class VehicleDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly vehicleService = inject(VehicleService);

  protected readonly vehicle$ = this.route.paramMap.pipe(
    map((params) => {
      const id = params.get('id');
      return id === null ? undefined : this.vehicleService.getVehicleById(id);
    }),
  );
}
