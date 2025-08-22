import { Component, Input } from '@angular/core';
import { ChildComponent } from '../child/child.component';
@Component({
  selector: 'init-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class InitParentComponent {
  user: string = 'Ramdas';
  changeName() {
    this.user = 'Jai shree ram !';
  }
}
