import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitParentComponent } from './parent.component';

describe('ParentComponent', () => {
  let component: InitParentComponent;
  let fixture: ComponentFixture<InitParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InitParentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InitParentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
