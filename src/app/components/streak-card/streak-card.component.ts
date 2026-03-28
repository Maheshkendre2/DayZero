import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { StreakWithDays } from '../../models/streak.interface';
import { StreakService } from '../../services/streak.service';

@Component({
  selector: 'app-streak-card',
  templateUrl: './streak-card.component.html',
  styleUrls: ['./streak-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class StreakCardComponent {
  @Input() streak!: StreakWithDays;
  @Output() deleted = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  showConfirmDelete = false;
  showConfirmReset = false;

  constructor(private streakService: StreakService) {}

  get categoryColor(): string {
    const colors: { [key: string]: string } = {
      'Career': '#3880ff',
      'Fitness': '#2dd36f',
      'Recovery': '#ffc409',
      'Habit': '#eb445a'
    };
    return colors[this.streak.category] || this.streak.color;
  }

  get milestoneBadge(): string {
    const badges: { [key: string]: string } = {
      'bronze': '🥉',
      'silver': '🥈',
      'gold': '🥇',
      'platinum': '👑'
    };
    return this.streak.milestone ? badges[this.streak.milestone] : '';
  }

  onResetStreak(): void {
    this.showConfirmReset = true;
  }

  confirmReset(): void {
    this.streakService.resetStreak(this.streak.id);
    this.showConfirmReset = false;
    this.reset.emit();
  }

  cancelReset(): void {
    this.showConfirmReset = false;
  }

  onDeleteStreak(): void {
    this.showConfirmDelete = true;
  }

  confirmDelete(): void {
    this.streakService.deleteStreak(this.streak.id);
    this.showConfirmDelete = false;
    this.deleted.emit();
  }

  cancelDelete(): void {
    this.showConfirmDelete = false;
  }
}
