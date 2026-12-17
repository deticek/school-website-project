import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dejavnosti } from './dejavnosti';

describe('Dejavnosti', () => {
  let component: Dejavnosti;
  let fixture: ComponentFixture<Dejavnosti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dejavnosti],
    }).compileComponents();

    fixture = TestBed.createComponent(Dejavnosti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
