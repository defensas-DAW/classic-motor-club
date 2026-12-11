import { AsyncPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { VehicleService } from '../../services/vehicle.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-vehicle-detail',
  styleUrl: './vehicle-detail.scss',
  templateUrl: './vehicle-detail.html',
})
export class VehicleDetail {
  private readonly vehicles = inject(VehicleService).vehicles;
  private readonly routeParams = toSignal(inject(ActivatedRoute).paramMap);

  protected readonly vehicle = computed(() => {
    const id = this.routeParams()?.get('id');
    return this.vehicles().find((vehicle) => vehicle.id === id);
  });
}
