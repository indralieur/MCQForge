import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router'
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private router:Router) {}
  
  // Optional: Add any component logic here
  onGenerateQuiz(){
    this.router.navigate(['/generate-quiz']);
  }

  onViewLibrary(): void {
    // Additional logic before navigation if needed
    console.log('Navigating to quiz library...');
  }

  onViewResults(): void {
    // Additional logic before navigation if needed
    console.log('Navigating to results...');
  }
}
