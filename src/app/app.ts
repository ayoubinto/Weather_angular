import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Calculs } from "./calculs/calculs";
import { DirectivesExample } from "./directives-example/directives-example";
import { TpJeuHasard } from "./tp-jeu-hasard/tp-jeu-hasard";
import { PipeExemple } from "./pipe-exemple/pipe-exemple";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Calculs, DirectivesExample, TpJeuHasard, PipeExemple],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TP_angular');
}
