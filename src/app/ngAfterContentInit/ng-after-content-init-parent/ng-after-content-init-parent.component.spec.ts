import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgAfterContentInitParentComponent } from './ng-after-content-init-parent.component';

describe('NgAfterContentInitParentComponent', () => {
  let component: NgAfterContentInitParentComponent;
  let fixture: ComponentFixture<NgAfterContentInitParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgAfterContentInitParentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgAfterContentInitParentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
