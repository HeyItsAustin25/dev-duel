import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-duel',
  templateUrl: './duel.component.html',
  styleUrls: ['./duel.component.css']
})
export class DuelComponent {
  username1: string = '';
  username2: string = '';
  userProfiles: any[] = [];
  winner: any = null;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    this.errorMessage = '';
    this.userProfiles = [];
    this.winner = null;

    if (!this.username1.trim() || !this.username2.trim()) {
      this.errorMessage = 'Please enter both usernames.';
      return;
    }

    this.loading = true;
    const url = `${environment.apiUrl}/users?username=${this.username1.trim()}&username=${this.username2.trim()}`;

    this.http.get<any[]>(url).subscribe({
      next: (data) => {
        this.userProfiles = data;
        this.loading = false;

        if (data.length === 2) {
          this.determineWinner();
        } else {
          this.errorMessage = 'Could not fetch both users.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err.error?.tips || err.error?.error || 'Error fetching duel data.';
      }
    });
  }

  determineWinner() {
    const [a, b] = this.userProfiles;

    const scoreA =
      a['public-repos'] * 1 +
      a['followers'] * 2 +
      a['total-stars'] * 0.1;

    const scoreB =
      b['public-repos'] * 1 +
      b['followers'] * 2 +
      b['total-stars'] * 0.1;

    if (scoreA > scoreB) this.winner = a;
    else if (scoreB > scoreA) this.winner = b;
    else this.winner = null; // tie
  }

  isWinner(user: any) {
    return this.winner && this.winner.username === user.username;
  }
}
