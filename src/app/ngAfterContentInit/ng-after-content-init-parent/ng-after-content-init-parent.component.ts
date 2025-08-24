import { Component } from '@angular/core';
import { NgAfterContentInitChildComponent } from '../ng-after-content-init-child/ng-after-content-init-child.component';

@Component({
  selector: 'app-ng-after-content-init-parent',
  imports: [NgAfterContentInitChildComponent],
  templateUrl: './ng-after-content-init-parent.component.html',
  styleUrl: './ng-after-content-init-parent.component.css',
})
export class NgAfterContentInitParentComponent {
  message: string = 'Initial Message';

  changeMessage() {
    this.message = 'Message changed';
  }
}
