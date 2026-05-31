import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HijoTres } from './hijo-tres';

describe('HijoTres', () => {
  let component: HijoTres;
  let fixture: ComponentFixture<HijoTres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HijoTres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HijoTres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
