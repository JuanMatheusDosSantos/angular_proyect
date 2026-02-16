import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Controlflujo } from './controlflujo';

describe('Controlflujo', () => {
  let component: Controlflujo;
  let fixture: ComponentFixture<Controlflujo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Controlflujo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Controlflujo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
