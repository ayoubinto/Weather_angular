import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-directives-example',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass, NgStyle],
  templateUrl: './directives-example.html',
  styleUrl: './directives-example.css',
})
export class DirectivesExample {
  tab:number[] = [5,6,7,8,9,10]
  moyennes:number[]=[14,9,15,16,15,11,2];
  afficherColor:boolean = false;
  public changeColor():void{
    this.afficherColor=!this.afficherColor;
  }
}
