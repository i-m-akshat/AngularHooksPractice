import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  AfterViewChecked,
} from '@angular/core';

@Component({
  selector: 'app-init-component',
  templateUrl: './init-component.component.html',
  styleUrls: ['./init-component.component.css'],
})
export class InitComponentComponent implements AfterViewInit, AfterViewChecked {
  @ViewChild('usernameInput') username!: ElementRef;
  @ViewChild('container') container!: ElementRef;

  previousValue: string = '';
  inputCounter: number = 0;

  ngAfterViewInit() {
    this.username.nativeElement.focus();
    console.log('Input element:', this.username.nativeElement);
  }

  ngAfterViewChecked() {
    const currentValue = this.username.nativeElement.value;
    if (currentValue !== this.previousValue) {
      console.warn('Value changed:', currentValue);
      this.previousValue = currentValue;
    }
  }

  addField = () => {
    // 1. Create a new input element using a standard DOM method.
    const newField = document.createElement('input');

    // 2. Set its type and a unique ID.
    newField.type = 'text';
    newField.id = 'input-' + this.inputCounter;
    newField.placeholder = 'Dynamic Field ' + (this.inputCounter + 1);

    // 3. Add the new input to the container using its nativeElement.
    this.container.nativeElement.appendChild(newField);

    // 4. Create a line break for spacing
    const br = document.createElement('br');
    this.container.nativeElement.appendChild(br);

    // 5. Increment the counter for the next input.
    this.inputCounter++;
  };
}
