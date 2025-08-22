import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input() Name!: string;
  @Output() qualityNot = new EventEmitter<string>();
  ngOnChanges(changes: SimpleChanges) {
    console.warn('ngOnchanges called', changes);
  }
  changeMyQuality() {
    this.qualityNot.emit('Good');
  }
}

//so ng on changes is basically used to keep track of changes done in @input by parent to child component
/**Think of it like this:

Parent changes username → Child wants to know “Hey! The value just changed!” → ngOnChanges() runs. */
