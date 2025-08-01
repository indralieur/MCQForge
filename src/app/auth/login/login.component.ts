import { CommonModule } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

declare var particlesJS: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports:[ReactiveFormsModule, CommonModule, RouterModule]
})
export class LoginComponent implements OnInit, AfterViewInit {
  loginForm!: FormGroup;
  isLoading = false;
  showPassword = false;
  loginError = '';
  returnUrl = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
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
    
    // Get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  private initializeForm(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.loginError = '';
      
      const formData = {
        email: this.loginForm.get('email')?.value,
        password: this.loginForm.get('password')?.value,
        rememberMe: this.loginForm.get('rememberMe')?.value
      };

      console.log('Login data:', formData);

      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        
        // Simulate different login scenarios
        if (formData.email === 'demo@mcqforge.com' && formData.password === 'demo123') {
          // Successful login
          console.log('Login successful!');
          
          // Store authentication token (if using real API)
          if (formData.rememberMe) {
            localStorage.setItem('rememberUser', 'true');
          }
          
          // Navigate to return URL or dashboard
          this.router.navigate([this.returnUrl]);
        } else {
          // Login failed
          this.loginError = 'Invalid email or password. Please try again.';
          
          // Clear password field on error
          this.loginForm.get('password')?.setValue('');
        }
        
      }, 2000);

    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(field => {
      const control = this.loginForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  forgotPassword(event: Event): void {
    event.preventDefault();
    // Navigate to forgot password page or open modal
    this.router.navigate(['/forgot-password']);
    // Or open modal/dialog
    console.log('Forgot password clicked');
  }

  // Getter methods for easy access to form controls in template
  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  get rememberMe() {
    return this.loginForm.get('rememberMe');
  }
}