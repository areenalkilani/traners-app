import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainerService, Trainer } from '../services/trainer';
import { TrainerCardComponent } from '../trainer-card/trainer-card';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, TrainerCardComponent],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css'
})
export class TrainersComponent implements OnInit {

  trainers: Trainer[] = [];

  constructor(private trainerService: TrainerService) {}

  ngOnInit(): void {
    this.trainers = this.trainerService.getTrainers();
  }
}

