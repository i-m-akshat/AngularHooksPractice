import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input() name!: string;
  constructor() {
    console.log('constructor called. Name is ' + this.name);
  }
  ngOnInit() {
    console.log('ngOnInit called. name is', this.name);
  }
}

/**Why not the constructor?

constructor() is called first, but Angular hasn’t set the @Input() values yet.

So if you try to use an input in the constructor, it might be undefined.

ngOnInit is safe for inputs. */
