import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Personne } from '../classes/personnes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title = 'TPTestAngular';
  personne: Personne = new Personne(10,'Bouaziz','Ayoub')
  dirBonjour(){
    return "Bonjour mes étudiants"
  }
  
  constructor(private route:Router){}
  goToPipe(){
    this.route.navigate(['/pipe']);
  } 
  goToCalcul(){
    this.route.navigate(['/calcul']);
  } 
  goTodirective(){
    this.route.navigate(['/directive']);
  } 
}
