import { Component } from '@angular/core';
import { ParentComponent } from './ngOnChanged/parent/parent.component';
import { InitParentComponent } from './ngOnInit/parent/parent.component';
import { DoCheckParentComponent } from './ngDoCheck/do-check-parent/do-check-parent.component';

@Component({
  selector: 'app-root',
  standalone: true, // This line is added
  imports: [ParentComponent, InitParentComponent, DoCheckParentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-hooks';
}
