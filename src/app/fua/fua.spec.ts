import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fua } from './fua';

describe('Fua', () => {
  let component: Fua;
  let fixture: ComponentFixture<Fua>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fua]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fua);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
