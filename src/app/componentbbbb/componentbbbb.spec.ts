import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Componentbbbb } from './componentbbbb';

describe('Componentbbbb', () => {
  let component: Componentbbbb;
  let fixture: ComponentFixture<Componentbbbb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Componentbbbb],
    }).compileComponents();

    fixture = TestBed.createComponent(Componentbbbb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
