import { Component } from '@angular/core';
import { DoCheckChildComponent } from '../do-check-child/do-check-child.component';
import { Author } from '../../Models/Author';
@Component({
  selector: 'app-do-check-parent',
  imports: [DoCheckChildComponent],
  standalone: true,
  templateUrl: './do-check-parent.component.html',
  styleUrl: './do-check-parent.component.css',
})
export class DoCheckParentComponent {
  author: Author;
  constructor() {
    this.author = {
      id: 1,
      name: 'Akshat',
    };
  }

  changeAuthor() {
    this.author = { name: 'Charlie', id: 2 };
  }
  changeAuthorId() {
    this.author.id = 2;
  }
}
