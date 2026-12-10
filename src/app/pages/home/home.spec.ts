import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import vehicles from '../../data/vehicles.json';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render a card for each featured vehicle', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const cards = page.querySelectorAll('app-vehicle-card h3');
    const featuredNames = vehicles
      .filter((vehicle) => vehicle.featured)
      .map((vehicle) => vehicle.name);
    expect(Array.from(cards, (heading) => heading.textContent)).toEqual(featuredNames);
  });
});
