import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculs',
  imports: [FormsModule],
  templateUrl: './calculs.html',
  styleUrl: './calculs.css',
})
export class Calculs {
  op1:number = 0;
  op2:number = 0;
  result:string ='';
  cond:string = '';
  add():void{
    this.result = (this.op1 + this.op2).toString();
  }
  mul():void{
    this.result = (this.op1 * this.op2).toString();
  }
  div():void{
    if(this.op2 == 0){
      this.result = "Impossible de déviser par zéro" 
    }else{
      this.result = (this.op1 / this.op2).toString();
    }
  }
  sous():void{
    this.result = (this.op1 - this.op2).toString();
  }
}
