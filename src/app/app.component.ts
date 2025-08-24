import { Component } from '@angular/core';
import { ParentComponent } from './ngOnChanged/parent/parent.component';
import { InitParentComponent } from './ngOnInit/parent/parent.component';
import { DoCheckParentComponent } from './ngDoCheck/do-check-parent/do-check-parent.component';
import { NgAfterContentInitParentComponent } from './ngAfterContentInit/ng-after-content-init-parent/ng-after-content-init-parent.component';
import { InitComponentComponent } from './ngAfterViewInit/init-component/init-component.component';
import { CheckedComponent } from './ngAfterViewChecked/checked/checked.component';

@Component({
  selector: 'app-root',
  standalone: true, // This line is added
  imports: [
    ParentComponent,
    InitParentComponent,
    DoCheckParentComponent,
    NgAfterContentInitParentComponent,
    InitComponentComponent,
    CheckedComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-hooks';
}
