import { TestBed } from '@angular/core/testing';
import { Registration } from './registration';

describe('Registration', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registration],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.removeItem('registrations');
  });

  it('should validate the form, append an inscription and reset the fields', async () => {
    const registration = {
      nombre: 'Ana Torres',
      correo: 'ana@example.com',
      marca: 'SEAT',
      modelo: '600 D',
      anio: '1965',
      categoria: 'regularidad',
    };
    const previousRegistration = {
      ...registration,
      nombre: 'Luis Pérez',
      correo: 'luis@example.com',
    };
    localStorage.setItem('registrations', JSON.stringify([previousRegistration]));

    const fixture = TestBed.createComponent(Registration);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const form = page.querySelector('form')!;
    const submit = form.querySelector('button')!;
    const setField = (name: string, value: string) => {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
      field.value = value;
      field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
    };

    expect(submit.disabled).toBe(true);

    for (const [name, value] of Object.entries(registration)) {
      setField(name, value);
    }

    for (const [name, invalidValue] of [
      ['nombre', '   '],
      ['correo', 'correo-invalido'],
      ['anio', '65'],
    ] as const) {
      setField(name, invalidValue);
      await fixture.whenStable();
      expect(submit.disabled).toBe(true);
      setField(name, registration[name]);
    }

    await fixture.whenStable();
    expect(submit.disabled).toBe(false);
    submit.click();
    await fixture.whenStable();

    expect(localStorage.getItem('registrations')).toBe(
      JSON.stringify([previousRegistration, registration]),
    );
    expect(page.querySelector('[role="status"]')?.textContent).toBe(
      'Inscripción guardada correctamente.',
    );
    expect(Array.from(new FormData(form).values())).toEqual(['', '', '', '', '', '']);
    expect(submit.disabled).toBe(true);
  });
});
