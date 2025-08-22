import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './ngOnChanged/parent/parent.component';
import { InitParentComponent } from './ngOnInit/parent/parent.component';
@Component({
  selector: 'app-root',
  imports: [ParentComponent, InitParentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-hooks';
}
