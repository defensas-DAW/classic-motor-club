import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import vehicles from '../../data/vehicles.json';
import { Catalog } from './catalog';

describe('Catalog', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalog],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render a card for every vehicle in the catalog', async () => {
    const fixture = TestBed.createComponent(Catalog);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const cards = page.querySelectorAll('app-vehicle-card h3');
    expect(Array.from(cards, (heading) => heading.textContent)).toEqual(
      vehicles.map((vehicle) => vehicle.name),
    );
  });

  it('should combine the filters and restore all vehicles when cleared', async () => {
    const allNames = vehicles.map((vehicle) => vehicle.name);
    const fixture = TestBed.createComponent(Catalog);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const search = page.querySelector<HTMLInputElement>('#buscar-modelo')!;
    const category = page.querySelector<HTMLSelectElement>('#filtrar-categoria')!;
    const displayedNames = () =>
      Array.from(page.querySelectorAll('app-vehicle-card h3'), (heading) => heading.textContent);

    search.value = '  seat  ';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(displayedNames()).toEqual(['SEAT 600 D']);

    category.value = 'Deportivo clásico';
    category.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(displayedNames()).toEqual([]);
    expect(page.textContent).toContain('No se encontraron vehículos.');

    search.value = '';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(displayedNames()).toEqual(['Alpine A110']);

    category.value = '';
    category.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(displayedNames()).toEqual(allNames);
  });
});
