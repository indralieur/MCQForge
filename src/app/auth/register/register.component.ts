import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

declare var particlesJS: any;

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports:[ReactiveFormsModule, CommonModule, RouterModule],
  standalone: true
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {}

  ngAfterViewInit(): void {
    particlesJS('particles-js', {
      particles: {
        number: {
          value: 120,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: '#ffffff'
        },
        opacity: {
          value: 0.5,
          random: true
        },
        size: {
          value: 3,
          random: true
        },
        move: {
          direction: 'bottom',
          speed: 6
        },
        line_linked: {
          enable: false
        }
      },
      interactivity: {
        events: {
          onhover: {
            enable: true,
            type: 'grab'
          },
          onclick: {
            enable: false
          }
        }
      },
      retina_detect: true
    });
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.registerForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      agreeToTerms: [false, [Validators.requiredTrue]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      
      const formData = {
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        agreeToTerms: this.registerForm.get('agreeToTerms')?.value
      };

      console.log('Registration data:', formData);

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        
        // Handle successful registration
        console.log('Registration successful!');
        
        // Navigate to login or dashboard
        // this.router.navigate(['/login']);
        // Or show success message
        alert('Registration successful! Please check your email to verify your account.');
        
      }, 2000);

    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.registerForm.controls).forEach(field => {
      const control = this.registerForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  openTerms(event: Event): void {
    event.preventDefault();
    // Open terms of service in new window or modal
    window.open('/terms-of-service', '_blank');
  }

  openPrivacy(event: Event): void {
    event.preventDefault();
    // Open privacy policy in new window or modal
    window.open('/privacy-policy', '_blank');
  }

  // Getter methods for easy access to form controls in template
  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get agreeToTerms() {
    return this.registerForm.get('agreeToTerms');
  }
}