import { Component, ContentChild, ElementRef, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrls: ['./demo.component.css']
})
export class DemoComponent {
  title: string = 'Demo component';

  @Input()
  message: string;

  constructor() {
    console.log('From demo constructor.');
    console.log(this.title);
    console.log("message ------------> " + this.message);
  }

  @ContentChild('projContent') projectedContent!: ElementRef;

  ngOnChanges(changes: SimpleChanges) {
    console.log("On changes hook is called")
    // console.log("message called after ng on change ------------> " + this.message);
    console.log(changes);
  }


  ngAfterViewInit() {
    console.log(this.projectedContent);
  }
}
