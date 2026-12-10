import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import vehicles from '../../data/vehicles.json';
import { VehicleDetail } from './vehicle-detail';

describe('VehicleDetail', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
  });

  it('should display an existing vehicle even when it is not featured', async () => {
    const vehicle = vehicles.find((item) => !item.featured)!;
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/vehiculo/${vehicle.id}`, VehicleDetail);

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(vehicle.name);
    expect(harness.routeNativeElement?.textContent).toContain(vehicle.history);
  });

  it('should update the page when the route changes to an unknown vehicle', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/vehiculo/${vehicles[0].id}`, VehicleDetail);
    await harness.navigateByUrl('/vehiculo/vehiculo-inexistente', VehicleDetail);

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(
      'Vehículo no encontrado',
    );
    expect(harness.routeNativeElement?.querySelector('article')).toBeNull();
  });
});
