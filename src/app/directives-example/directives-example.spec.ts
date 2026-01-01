import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivesExample } from './directives-example';

describe('DirectivesExample', () => {
  let component: DirectivesExample;
  let fixture: ComponentFixture<DirectivesExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectivesExample]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectivesExample);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
