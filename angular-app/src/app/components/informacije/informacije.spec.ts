import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Informacije } from './informacije';

describe('Informacije', () => {
  let component: Informacije;
  let fixture: ComponentFixture<Informacije>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Informacije],
    }).compileComponents();

    fixture = TestBed.createComponent(Informacije);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
