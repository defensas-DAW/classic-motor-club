import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import vehicles from '../../data/vehicles.json';
import { VehicleCard } from './vehicle-card';

describe('VehicleCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should display the supplied vehicle', async () => {
    const vehicle = vehicles[0];
    const fixture = TestBed.createComponent(VehicleCard);
    fixture.componentRef.setInput('vehicle', vehicle);
    await fixture.whenStable();

    const card = fixture.nativeElement as HTMLElement;
    expect(card.querySelector('h3')?.textContent).toBe(vehicle.name);
    expect(card.textContent).toContain(`${vehicle.powerCv} CV`);
    expect(card.querySelector('a')?.getAttribute('href')).toBe(`/vehiculo/${vehicle.id}`);
  });
});
