import { Component, computed, inject, signal } from '@angular/core';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  imports: [VehicleCard],
  selector: 'app-catalog',
  styleUrl: './catalog.scss',
  templateUrl: './catalog.html',
})
export class Catalog {
  private readonly vehicles = inject(VehicleService).getVehicles();

  protected readonly categories = [...new Set(this.vehicles.map((vehicle) => vehicle.category))];
  protected readonly searchText = signal('');
  protected readonly selectedCategory = signal('');

  protected readonly filteredVehicles = computed(() => {
    const search = this.searchText().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.vehicles.filter((vehicle) => {
      const matchesSearch = vehicle.name.toLowerCase().includes(search);
      const matchesCategory = category === '' || vehicle.category === category;
      return matchesSearch && matchesCategory;
    });
  });
}
