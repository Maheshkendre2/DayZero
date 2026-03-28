import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { StreakService } from '../../services/streak.service';

@Component({
  selector: 'app-add-streak-modal',
  templateUrl: './add-streak-modal.component.html',
  styleUrls: ['./add-streak-modal.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, ReactiveFormsModule]
})
export class AddStreakModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() streakAdded = new EventEmitter<void>();

  form!: FormGroup;
  categories = ['Career', 'Fitness', 'Recovery', 'Habit'];
  colors = [
    '#3880ff', // Blue
    '#2dd36f', // Green
    '#ffc409', // Yellow
    '#eb445a', // Red
    '#00d4ff', // Cyan
    '#ff007f'  // Pink
  ];

  constructor(private fb: FormBuilder, private streakService: StreakService) {
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      category: ['Career', Validators.required],
      color: [this.colors[0], Validators.required],
      icon: ['checkmark-circle']
    });
  }

  onAddStreak(): void {
    if (this.form.valid) {
      const { title, category, color, icon } = this.form.value;
      this.streakService.createStreak(title, category, color, icon);
      this.streakAdded.emit();
      this.form.reset();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  get isFormValid(): boolean {
    return this.form.valid;
  }
}
