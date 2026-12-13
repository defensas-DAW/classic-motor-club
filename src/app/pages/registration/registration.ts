import { Component, inject, signal } from '@angular/core';
import { fallbackVehicleImage } from '../../models/vehicle';
import { VehicleService } from '../../services/vehicle.service';

const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxImageBytes = 500 * 1024;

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
  protected readonly saving = signal(false);

  protected async register(event: SubmitEvent, form: HTMLFormElement): Promise<void> {
    event.preventDefault();
    if (this.saving() || !form.reportValidity()) return;

    const data = new FormData(form);
    const text = (field: string) => String(data.get(field) ?? '').trim();
    const history = text('historial');

    if (!history) {
      this.message.set('Introduce la descripción y el historial del vehículo');
      return;
    }

    const imageInput = form.elements.namedItem('imagen') as HTMLInputElement;
    const file = imageInput.files?.[0];
    let image = fallbackVehicleImage;

    if (file) {
      if (!allowedImageTypes.includes(file.type)) {
        this.message.set('Selecciona una imagen JPG, PNG o WebP.');
        return;
      }

      if (file.size > maxImageBytes) {
        this.message.set('La imagen no puede superar los 500 KB.');
        return;
      }

      this.saving.set(true);
      try {
        image = await this.readImage(file);
      } catch {
        this.message.set('No se pudo leer la imagen. Selecciona otra.');
        return;
      } finally {
        this.saving.set(false);
      }
    }

    const added = this.vehicleService.addVehicle({
      id: crypto.randomUUID(),
      name: `${text('marca')} ${text('modelo')}`,
      image,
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
      this.message.set('No se pudo guardar la inscripción en el almacenamiento del navegador.');
      return;
    }

    form.reset();
    this.message.set('El vehículo ya está en el catálogo!!');
  }

  private async readImage(file: File): Promise<string> {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reader.onabort = () => reject(reader.error);
      reader.readAsDataURL(file);
    });

    const image = new Image();
    image.src = dataUrl;
    await image.decode();

    return dataUrl;
  }
}
