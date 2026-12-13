import { Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide {
  protected readonly exampleVehicle = inject(VehicleService).vehicles()[0];

  protected readonly palette = [
    { name: 'color-racing-green', label: 'Verde carreras', dark: true },
    { name: 'color-red', label: 'Rojo oscuro', dark: true },
    { name: 'color-cream', label: 'Crema', dark: false },
    { name: 'color-leather-brown', label: 'Cuero', dark: true },
    { name: 'color-chrome', label: 'Cromado', dark: false },
    { name: 'color-text', label: 'Texto', dark: true },
  ];
  protected readonly fontTokens = ['font-heading', 'font-body'];
  protected readonly layoutTokens = [
    'spacing-xs',
    'spacing-sm',
    'spacing-md',
    'spacing-base',
    'spacing-lg',
    'spacing-xl',
    'breakpoint-mobile',
    'breakpoint-tablet',
    'breakpoint-desktop',
  ];
  protected readonly tokenValues = signal<Record<string, string>>({});

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    afterNextRender(() => {
      const styles = getComputedStyle(host);
      const names = [
        ...this.palette.map((color) => color.name),
        ...this.fontTokens,
        ...this.layoutTokens,
      ];
      this.tokenValues.set(
        Object.fromEntries(
          names.map((name) => [name, styles.getPropertyValue('--guide-' + name).trim()]),
        ),
      );
    });
  }
}
