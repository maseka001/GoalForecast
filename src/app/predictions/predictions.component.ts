import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface CalendarDay {
  date: Date;
  isDisabled: boolean;
  isSelected: boolean;
}

interface FilterOption {
  value: string;
  name: string;
}

interface Prediction {
  label: string;
  value: string;
  odds?: number;
  highlight?: boolean;
}

interface Stat {
  label: string;
  value: string;
}

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: Date;
  time: string;
  venue: string;
  confidence: number;
  homeWinOdds?: number;
  drawOdds?: number;
  awayWinOdds?: number;
  keyPredictions: Prediction[];
  analysis: string;
  stats?: Stat[];
  showAnalysis: boolean;
  isBookmarked: boolean;
  betLink?: string;
}

@Component({
  selector: 'app-predictions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './predictions.component.html',
  styleUrls: ['./predictions.component.css']
})
export class PredictionsComponent {
  // Prediction Data
  matches: Match[] = [
    {
      id: '1',
      homeTeam: 'Arsenal',
      awayTeam: 'Chelsea',
      league: 'Premier League',
      date: new Date('2025-05-22'),
      time: '18:00',
      venue: 'Emirates Stadium',
      confidence: 78,
      homeWinOdds: 2.10,
      drawOdds: 3.40,
      awayWinOdds: 3.20,
      keyPredictions: [
        { label: 'Match Result', value: 'Draw', odds: 3.40, highlight: true },
        { label: 'Over/Under', value: 'Over 2.5', odds: 1.80, highlight: true },
        { label: 'Both Teams Score', value: 'Yes', odds: 1.65 },
        { label: 'Correct Score', value: '2-2', odds: 11.00 }
      ],
      analysis: 'Both teams have strong attacking records, making this a high-scoring affair. Arsenal has won 4 of their last 5 home games, while Chelsea has drawn 3 of their last 5 away matches. Expect an open game with chances at both ends.',
      stats: [
        { label: 'Arsenal Home Form', value: 'W-W-W-D-W' },
        { label: 'Chelsea Away Form', value: 'D-W-L-D-W' },
        { label: 'Last 5 Meetings', value: '2-2, 1-0, 0-1, 2-2, 3-1' },
        { label: 'Avg. Goals/Game', value: '3.2' }
      ],
      showAnalysis: false,
      isBookmarked: false,
      betLink: '#'
    },

    {
      id: '2',
      homeTeam: 'Liverpool',
      awayTeam: 'Brighton',
      league: 'Premier League',
      date: new Date('2025-05-22'),
      time: '18:00',
      venue: 'Anfield Stadium',
      confidence: 78,
      homeWinOdds: 2.10,
      drawOdds: 3.40,
      awayWinOdds: 3.20,
      keyPredictions: [
        { label: 'Match Result', value: 'Draw', odds: 3.40, highlight: true },
        { label: 'Over/Under', value: 'Over 2.5', odds: 1.80, highlight: true },
        { label: 'Both Teams Score', value: 'Yes', odds: 1.65 },
        { label: 'Correct Score', value: '2-2', odds: 11.00 }
      ],
      analysis: 'Both teams have strong attacking records, making this a high-scoring affair. Arsenal has won 4 of their last 5 home games, while Chelsea has drawn 3 of their last 5 away matches. Expect an open game with chances at both ends.',
      stats: [
        { label: 'Arsenal Home Form', value: 'W-W-W-D-W' },
        { label: 'Chelsea Away Form', value: 'D-W-L-D-W' },
        { label: 'Last 5 Meetings', value: '2-2, 1-0, 0-1, 2-2, 3-1' },
        { label: 'Avg. Goals/Game', value: '3.2' }
      ],
      showAnalysis: false,
      isBookmarked: false,
      betLink: '#'
    },
     {
      id: '3',
      homeTeam: 'Man City',
      awayTeam: 'Man United',
      league: 'Premier League',
      date: new Date('2025-05-22'),
      time: '18:00',
      venue: 'Etihad Stadium',
      confidence: 78,
      homeWinOdds: 2.10,
      drawOdds: 3.40,
      awayWinOdds: 3.20,
      keyPredictions: [
        { label: 'Match Result', value: 'Draw', odds: 3.40, highlight: true },
        { label: 'Over/Under', value: 'Over 2.5', odds: 1.80, highlight: true },
        { label: 'Both Teams Score', value: 'Yes', odds: 1.65 },
        { label: 'Correct Score', value: '2-2', odds: 11.00 }
      ],
      analysis: 'Both teams have strong attacking records, making this a high-scoring affair. Arsenal has won 4 of their last 5 home games, while Chelsea has drawn 3 of their last 5 away matches. Expect an open game with chances at both ends.',
      stats: [
        { label: 'Arsenal Home Form', value: 'W-W-W-D-W' },
        { label: 'Chelsea Away Form', value: 'D-W-L-D-W' },
        { label: 'Last 5 Meetings', value: '2-2, 1-0, 0-1, 2-2, 3-1' },
        { label: 'Avg. Goals/Game', value: '3.2' }
      ],
      showAnalysis: false,
      isBookmarked: false,
      betLink: '#'
    },
    
    // Add more matches if needed
  ];

  getTeamColor(teamName: string): string {
    const colors = ['#EF3947', '#1C3C8C', '#6C1D45', '#0057B8', '#E30613', '#6CABDD', '#FBEE23', '#132257'];
    return colors[Math.abs(this.hashCode(teamName)) % colors.length];
  }

  hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return hash;
  }

  getLeagueClass(league: string): string {
    switch (league) {
      case 'Premier League': return 'epl';
      case 'La Liga': return 'la-liga';
      case 'Bundesliga': return 'bundesliga';
      case 'Serie A': return 'serie-a';
      case 'Ligue 1': return 'ligue-1';
      case 'UEFA Champions League': return 'ucl';
      case 'UEFA Europa League': return 'uel';
      default: return 'other';
    }
  }

  toggleAnalysis(match: Match): void {
    match.showAnalysis = !match.showAnalysis;
  }

  toggleBookmark(match: Match): void {
    match.isBookmarked = !match.isBookmarked;
    // Backend sync could go here
  }

  sharePrediction(match: Match): void {
    console.log('Sharing prediction for:', `${match.homeTeam} vs ${match.awayTeam}`);
    // Add real share logic
  }

  // Filter & Calendar Logic
  leagues: FilterOption[] = [
    { value: 'all', name: 'All Leagues' },
    { value: 'epl', name: 'Premier League' },
    { value: 'la-liga', name: 'La Liga' },
    { value: 'serie-a', name: 'Serie A' },
    { value: 'bundesliga', name: 'Bundesliga' },
    { value: 'ligue-1', name: 'Ligue 1' },
    { value: 'ucl', name: 'UEFA Champions League' },
    { value: 'uel', name: 'UEFA Europa League' }
  ];

  sortOptions: FilterOption[] = [
    { value: 'time', name: 'Kick-off Time' },
    { value: 'league', name: 'League' },
    { value: 'confidence', name: 'Confidence' }
  ];

  selectedLeague: string = 'all';
  selectedSort: string = 'time';
  selectedDate: Date | null = null;
  dateRangeDisplay: string = '';

  showDatePicker: boolean = false;
  currentMonth: Date = new Date();
  dayNames: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: CalendarDay[] = [];

  constructor() {
    this.generateCalendarDays();
  }

  toggleDatePicker(): void {
    this.showDatePicker = !this.showDatePicker;
  }

  generateCalendarDays(): void {
    this.calendarDays = [];

    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const prevMonthDays = firstDay.getDay();
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    const nextMonthDays = 6 - lastDay.getDay();

    for (let i = prevMonthDays - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i);
      this.calendarDays.push({ date, isDisabled: true, isSelected: false });
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      const isSelected = this.selectedDate ? date.toDateString() === this.selectedDate.toDateString() : false;
      this.calendarDays.push({ date, isDisabled: false, isSelected });
    }

    for (let i = 1; i <= nextMonthDays; i++) {
      const date = new Date(year, month + 1, i);
      this.calendarDays.push({ date, isDisabled: true, isSelected: false });
    }
  }

  selectDate(day: CalendarDay): void {
    if (day.isDisabled) return;

    this.calendarDays.forEach(d => d.isSelected = false);
    day.isSelected = true;
    this.selectedDate = day.date;
  }

  previousMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() - 1, 1);
    this.generateCalendarDays();
  }

  nextMonth(): void {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 1);
    this.generateCalendarDays();
  }

  applyDateSelection(): void {
    if (this.selectedDate) {
      this.dateRangeDisplay = this.selectedDate.toLocaleDateString();
    }
    this.showDatePicker = false;
  }

  cancelDateSelection(): void {
    this.showDatePicker = false;
  }

  applyFilters(): void {
    const filters = {
      league: this.selectedLeague,
      sort: this.selectedSort,
      date: this.selectedDate
    };

    console.log('Applied Filters:', filters);
    // Apply filters to matches here
  }
}
