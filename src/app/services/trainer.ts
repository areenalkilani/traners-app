import { Injectable } from '@angular/core';

export interface Trainer {
  id: number;
  name: string;
  role: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrainerService {

private trainers: Trainer[] = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Frontend Developer',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  },
  {
    id: 2,
    name: 'Michael Brown',
    role: 'Backend Developer',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  },
  {
    id: 3,
    name: 'Ahmed Ali',
    role: 'UI/UX Designer',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  },
  {
    id: 4,
    name: 'Sara Smith',
    role: 'QA Engineer',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  },
  {
    id: 5,
    name: 'Emily Johnson',
    role: 'DevOps Engineer',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  },
  {
    id: 6,
    name: 'Lina Hassan',
    role: 'Full Stack Developer',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&h=300&w=300'
  }
];


  getTrainers(): Trainer[] {
    return this.trainers;
  }
}
