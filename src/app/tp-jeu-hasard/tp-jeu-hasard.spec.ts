import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TpJeuHasard } from './tp-jeu-hasard';

describe('TpJeuHasard', () => {
  let component: TpJeuHasard;
  let fixture: ComponentFixture<TpJeuHasard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TpJeuHasard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TpJeuHasard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
