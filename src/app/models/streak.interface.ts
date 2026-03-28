/**
 * Streak Interface - Defines the structure for each tracked streak
 * Used for type safety and data validation across the application
 */

export interface Streak {
  id: string;           // Unique identifier (UUID)
  title: string;        // Name of the streak (e.g., "Gym", "Coding")
  startDate: string;    // ISO 8601 timestamp when streak started
  category: 'Career' | 'Fitness' | 'Recovery' | 'Habit';  // Category classification
  color: string;        // Hex color code for UI display
  icon?: string;        // Optional icon identifier (ionicon name)
}

export interface StreakWithDays extends Streak {
  daysCount: number;    // Calculated days elapsed
  milestone?: 'bronze' | 'silver' | 'gold' | 'platinum';  // Achievement milestone
}
