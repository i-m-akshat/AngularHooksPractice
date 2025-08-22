import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  username: string = 'Alfa';
  quality: string = 'dumb';
  changeUsername(name: string) {
    this.username = name;
  }
  onQualityChange(event: string) {
    console.log(event);
    this.quality = event;
  }
}
