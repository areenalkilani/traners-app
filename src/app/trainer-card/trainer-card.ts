import { Component, Input } from '@angular/core';
import { Trainer } from '../services/trainer';

@Component({
  selector: 'app-trainer-card',
  standalone: true,
  templateUrl: './trainer-card.html',
  styleUrl: './trainer-card.css'
})
export class TrainerCardComponent {
  @Input() trainer!: Trainer;
}
