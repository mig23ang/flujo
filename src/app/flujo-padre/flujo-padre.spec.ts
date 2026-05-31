import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlujoPadre } from './flujo-padre';

describe('FlujoPadre', () => {
  let component: FlujoPadre;
  let fixture: ComponentFixture<FlujoPadre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlujoPadre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlujoPadre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
