import { Component, Input, SimpleChanges } from '@angular/core';
import { Author } from '../../Models/Author';

@Component({
  selector: 'app-do-check-child',
  imports: [],
  standalone: true,
  templateUrl: './do-check-child.component.html',
  styleUrl: './do-check-child.component.css',
})
export class DoCheckChildComponent {
  @Input() Author!: Author;
  private previousAuthorId!: number;
  ngOnChanges(changes: SimpleChanges) {
    console.warn('onChanged triggered and changes', changes);
  }
  ngDoCheck() {
    if (this.Author.id != this.previousAuthorId) {
      console.warn(`ngDoCheck triggered. Author ID has changed! 
        Previous ID: ${this.previousAuthorId}
        Current ID: ${this.Author.id}`);
      // Update the previous ID with the current one
      this.previousAuthorId = this.Author.id;
    }
  }
  // ngDoCheck(){
  //   if(this.Author.id!=this.Author.)
  // }
  // auth: Author = {
  //   id: this.Authori.id,
  //   name: this.Authori.name,
  // };
}
