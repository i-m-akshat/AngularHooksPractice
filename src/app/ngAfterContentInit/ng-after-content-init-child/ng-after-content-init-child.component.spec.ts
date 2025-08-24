import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgAfterContentInitChildComponent } from './ng-after-content-init-child.component';

describe('NgAfterContentInitChildComponent', () => {
  let component: NgAfterContentInitChildComponent;
  let fixture: ComponentFixture<NgAfterContentInitChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgAfterContentInitChildComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgAfterContentInitChildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
