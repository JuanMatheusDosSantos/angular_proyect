import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bananainbox } from './bananainbox';

describe('Bananainbox', () => {
  let component: Bananainbox;
  let fixture: ComponentFixture<Bananainbox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bananainbox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bananainbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
