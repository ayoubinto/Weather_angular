import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-tp-jeu-hasard',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './tp-jeu-hasard.html',
  styleUrl: './tp-jeu-hasard.css',
})
export class TpJeuHasard {
  nombre_sai:number = 0;
  nombre_secret:number = Math.floor(Math.random() * 100);
  msg:string = '';
  nombers_f:number=1;
  Comparer():void{
    if(this.nombre_sai > this.nombre_secret){
      this.msg = "le nombre saisi est supérieur au nombre secret"
    }
    else if(this.nombre_sai < this.nombre_secret){
      this.msg = "le nombre saisi est inférieur au nombre secret"
    }else{
      this.msg = "Bravo vous avez gagnez!!!"
      this.nombers_f = 0;
    }
    this.nombers_f++;
  }
}
