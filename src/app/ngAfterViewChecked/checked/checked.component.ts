import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-checked',
  imports: [],
  templateUrl: './checked.component.html',
  styleUrl: './checked.component.css',
})
export class CheckedComponent {
  @ViewChild('username') username!: ElementRef;
  previousValue!: ElementRef;
  ngAfterViewChecked() {
    console.log('previous value', this.previousValue);
    console.log('new value', this.username);
    this.previousValue = this.username;
  }
}
