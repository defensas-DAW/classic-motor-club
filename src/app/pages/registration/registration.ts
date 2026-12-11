import { Component, inject, signal } from '@angular/core';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  private readonly vehicleService = inject(VehicleService);

  protected readonly currentYear = new Date().getFullYear();
  protected readonly message = signal('');

  protected register(event: SubmitEvent, form: HTMLFormElement): void {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const text = (field: string) => String(data.get(field) ?? '').trim();
    const history = text('historial');

    if (!history) {
      this.message.set('Introduce la descripción y el historial del vehículo');
      return;
    }

    const added = this.vehicleService.addVehicle({
      id: crypto.randomUUID(),
      name: `${text('marca')} ${text('modelo')}`,
      year: Number(data.get('anio')),
      category: text('categoria'),
      description: history,
      powerCv: Number(data.get('potencia')),
      displacementCc: Number(data.get('cilindrada')),
      history,
      featured: false,
      ownerName: text('nombre'),
      ownerSurname: text('apellidos'),
      ownerEmail: text('correo'),
    });

    if (!added) {
      this.message.set('No se pudo guardar la inscripcion');
      return;
    }

    form.reset();
    this.message.set('El vehículo ya está en el catálogo!!');
  }
}
