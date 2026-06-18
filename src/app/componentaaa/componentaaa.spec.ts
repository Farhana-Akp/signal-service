import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Componentaaa } from './componentaaa';

describe('Componentaaa', () => {
  let component: Componentaaa;
  let fixture: ComponentFixture<Componentaaa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Componentaaa],
    }).compileComponents();

    fixture = TestBed.createComponent(Componentaaa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
