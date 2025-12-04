import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [NgIf, NgClass],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  @Input() max: number = 100;

  value: number | null = null;
  comment: string = '';
  isLow: boolean = false;

  constructor(private randomService: RandomService) {}

  generate() {
    const m = this.max || 100;
    this.value = this.randomService.getRandom(m);

    this.isLow = this.value <= 0.5 * m;
    this.comment = this.isLow
      ? 'Wartość niska (<= 0.5 * max)'
      : 'Wartość wysoka (> 0.5 * max)';
  }
}
