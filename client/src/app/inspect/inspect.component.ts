import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-inspect',
  templateUrl: './inspect.component.html',
  styleUrls: ['./inspect.component.css']
})
export class InspectComponent {
  username: string = '';
  userProfile: any = null;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.username.trim()) {
      this.errorMessage = 'Please enter a username.';
      this.userProfile = null;
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.userProfile = null;

    const url = `${environment.apiUrl}/user/${this.username.trim()}`;

    this.http.get(url).subscribe({
      next: (data) => {
        this.userProfile = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err.error?.tips || err.error?.error || 'User not found or server error.';
      }
    });
  }
}
