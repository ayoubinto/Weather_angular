import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, NgStyle, PercentPipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { TestPipePipe } from '../test-pipe-pipe';

@Component({
  selector: 'app-pipe-exemple',
  standalone: true,
  imports: [NgStyle, DatePipe, DecimalPipe, CurrencyPipe, UpperCasePipe, LowerCasePipe, PercentPipe, FormsModule,TestPipePipe],
  templateUrl: './pipe-exemple.html',
  styleUrl: './pipe-exemple.css',
})
export class PipeExemple {
  public dateAujourd : Date = new Date();
  public nombre:number = 0;
  public nombres:number = 100;
  public message:string = '';
  public value : number = 0;
  public nombre_ca:number = 0;
  public mot:string ="";
  public mots:string | null = "";
  constructor(){}
  ngOnInit():void{
    this.dateAujourd = new Date();
    this.nombre = 100;
    this.message = "Bonjour mes étudiants"
  }
  calculer(){
    this.nombre_ca = this.mot.length
  }
}
