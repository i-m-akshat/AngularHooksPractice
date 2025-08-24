import { Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-ng-after-content-init-child',
  imports: [],
  templateUrl: './ng-after-content-init-child.component.html',
  styleUrl: './ng-after-content-init-child.component.css',
})
export class NgAfterContentInitChildComponent {
  @ContentChild('childMessage') paraContent!: ElementRef; //accessing the project content
  @ContentChild('tabs') ulContent!: ElementRef;

  @ContentChild('mes') messageContent!: ElementRef;
  ngAfterContentInit() {
    console.log('ContentProjected');
    console.log('when projecting initialy the value is +', this.paraContent);
    console.log('prev value:', this.paraContent.nativeElement.outerText);
    console.log('ul values', this.ulContent);
    const liElements = this.ulContent.nativeElement.querySelectorAll('li');
    console.log('li Elements', liElements);
    liElements.forEach((item: any, index: any) => {
      console.log(`Item ${index + 1}:`, item.textContent);
    });
    // this.paraContent.nativeElement.outerText = 'The projected value changed';
  }
  ngAfterContentChecked() {
    console.log('Projected Content Checked');
    console.log('curr value:', this.paraContent.nativeElement.outerText);

    console.log(
      'curr message:' + this.messageContent.nativeElement.textContent
    );
  }
}
