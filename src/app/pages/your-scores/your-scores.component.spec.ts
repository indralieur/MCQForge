import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YourScoresComponent } from './your-scores.component';

describe('YourScoresComponent', () => {
  let component: YourScoresComponent;
  let fixture: ComponentFixture<YourScoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YourScoresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YourScoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
