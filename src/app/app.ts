import { Component, signal } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgClass, NgStyle} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgStyle, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = '';
  status = 'unregistered';
  registered = false;
  users = ['Maxi', 'Susi', 'Hansi', 'Franzi', 'Fritzi'];
  days = Days;
  day = Days.MONDAY;

  onRegister() {
    this.status = this.name + ' registered!';
    this.registered = true;
  }

  getColor() {
    if (this.registered) {
      return 'green';
    }
    return 'red';
  }
}

export enum Days {
  MONDAY,
  TUESDAY,
  WEDNESDAY,
}
