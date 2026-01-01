import { NgClass, NgIf } from '@angular/common';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import {CommonModule} from "@angular/common";
@Component({
  selector: 'app-weather',
  imports: [FormsModule,HttpClientModule,CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {
  showModal: boolean = false;
  modalType: string = '';
  modalData: any = {};
  country:any;
  temp:any;
  pres:any;
  weatherData:any;
  hum:any;
  apiCity:any;
  leblade:string = "";
  tz:any;
  link:string ="http://api.openweathermap.org/data/2.5/weather?q=";
  ss:string="&appid=";
  ket:string="c2198d9be39cae8fc474bf639d827643&units=metric";
  constructor(private http: HttpClient){
  }
  formattimezone(timezone:number){
    const signe = timezone>= 0 ? '+' : '-';
    const abs = Math.abs(timezone);
    const hours = Math.floor(abs / 3600);
    const minute = Math.floor(hours / 60);
    return `UTC${signe}${hours}`
  }
  formatTime(timestime:number,timezone:number){
    const date = new Date((timestime + timezone) * 1000);
    return date.toLocaleTimeString('fr-FR',{
      hour:'2-digit',
      minute:'2-digit'
    });
  }
  getWeatherData():void{
    let city = this.leblade.trim().toLowerCase();
    // Normalisation des noms
    // Al Quddus is capital of Palestine
    const cityMap: { [key: string]: string } = {
      'al quddus': 'Jerusalem',
      'al quds': 'Jerusalem',
      'al qods': 'Jerusalem',
      'alqods': 'Jerusalem',
      'alqouds': 'Jerusalem'
    };
    this.apiCity = cityMap[city] ?? this.leblade;
    const url = `${this.link}${this.apiCity}${this.ss}${this.ket}`;
     this.http.get(url).subscribe(       
     (response:any) =>{
        console.log(response);
        this.weatherData = response;
        this.tz = this.weatherData.timezone;
        this.country = this.weatherData['sys']['country'] == 'EH' ? 'MA' :
        //Changer Isreal => Palestine
        this.weatherData['sys']['country'] === 'IL' ? 'PS' :
        this.weatherData['sys']['country'];
        this.temp = this.weatherData['main']['temp'];
        this.pres = this.weatherData['main']['pressure'];
        this.hum = this.weatherData['main']['humidity'];
      },
      (Error) => {
        console.log(Error);
      }
    )
  }
    openModal(type: string) {
    this.showModal = true;
    this.modalType = type;
  console.log('openModal appelé avec :', type); // 👈 TEST
    switch(type) {
      case 'pays':
        this.modalData = {
          title: 'Localisation',
          value: this.country,
          details: [
            { label: 'Code pays', value: this.country },
            { label: 'Ville', value: this.leblade || 'Non spécifiée' },
            { label: 'Fuseau horaire', value: this.formattimezone(this.weatherData['timezone']) }
          ],
          description: 'Informations sur la localisation géographique de la recherche météo.'
        };
        break;
      case 'temperature':
        const round = (v: number) => Math.round(v * 10) / 10;
        this.modalData = {
          title: 'Température',
          value: this.temp + ' °C',
          details: [
            { label: 'Température actuelle', value: round(this.temp - 2) + ' °C' },
            { label: 'Ressentie', value: round(this.temp - 2) + ' °C' },
            { label: 'Min / Max', value: round(this.temp - 3) + ' / ' + round(this.temp + 5) + ' °C' }
          ],
          description: 'La température mesure le degré de chaleur ou de froid de l\'air ambiant.'
        };
        break;
      case 'pression':
        this.modalData = {
          title: 'Pression Atmosphérique',
          value: this.pres + ' hPa',
          details: [
            { label: 'Pression actuelle', value: this.pres + ' hPa' },
            { label: 'Type', value: this.pres > 1013 ? 'Haute pression' : 'Basse pression' },
            { label: 'Tendance', value: 'Stable' }
          ],
          description: 'La pression atmosphérique influence directement les conditions météorologiques.'
        };
        break;
      case 'humidite':
        this.modalData = {
          title: 'Humidité',
          value: this.hum + '%',
          details: [
            { label: 'Humidité relative', value: this.hum + '%' },
            { label: 'Point de rosée', value: '15 °C' },
            { label: 'Niveau', value: this.hum > 70 ? 'Élevé' : this.hum > 40 ? 'Normal' : 'Faible' }
          ],
          description: 'L\'humidité représente la quantité de vapeur d\'eau présente dans l\'air.'
        };
        break;
        case 'détails':
          const round_ = (v: number) => Math.round(v * 10) / 10;
          this.modalData = {
              details:[
                { label : 'Timezone', value:this.formattimezone(this.weatherData['timezone'])},
                { label: 'Latitude', value: this.weatherData['coord']['lat'] },
                { label: 'Longitude', value: this.weatherData['coord']['lon'] },
                { label : 'Niveau de la mer', value:this.weatherData['main']['sea_level']},
                { label : 'Vitesse de vent', value:round_(this.weatherData['wind']['speed'] * 3.6) +"km/h"},
                { label : 'Direction du vent', value:this.weatherData['wind']['deg']+"°"},
                { label : 'Lever du soleil', value:this.formatTime(this.weatherData['sys']['sunrise'],this.tz)},
                { label : 'Coucher du soleil', value:this.formatTime(this.weatherData['sys']['sunset'],this.tz)}
              ],
              description: 'Détails complets sur la localisation, le vent, le fuseau horaire et les données astronomiques.'
          };
          break;
    }
  }
  closeModal() {
    this.showModal = false;
  }
}
