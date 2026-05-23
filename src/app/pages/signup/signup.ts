import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';


function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const rePassword = control.get('rePassword');
  if (password && rePassword && password.value !== rePassword.value) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class SignupComponent {
  signupForm: FormGroup;
  isLoading = signal(false);
  errorMsg = signal('');
  successMsg = signal('');
  showPassword = signal(false);
  showRePassword = signal(false);
  step = signal(1); // step 1 = account info, step 2 = personal info

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rePassword: ['', Validators.required],
      address: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]]
    }, { validators: passwordMatchValidator });
  }

  get username() { return this.signupForm.get('username')!; }
  get email() { return this.signupForm.get('email')!; }
  get password() { return this.signupForm.get('password')!; }
  get rePassword() { return this.signupForm.get('rePassword')!; }
  get address() { return this.signupForm.get('address')!; }
  get phoneNumber() { return this.signupForm.get('phoneNumber')!; }
  get passwordMismatch() {
    return this.signupForm.errors?.['passwordMismatch'] && this.rePassword.touched;
  }

  togglePassword() { this.showPassword.update(v => !v); }
  toggleRePassword() { this.showRePassword.update(v => !v); }

  goNext() {
    this.username.markAsTouched();
    this.email.markAsTouched();
    this.password.markAsTouched();
    this.rePassword.markAsTouched();
    if (this.username.valid && this.email.valid && this.password.valid && this.rePassword.valid && !this.signupForm.errors?.['passwordMismatch']) {
      this.step.set(2);
    }
  }

  goBack() { this.step.set(1); }
  
  onSubmit() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    this.errorMsg.set('');

    this.authService.signup(this.signupForm.value).subscribe({
      next: () => {
        this.successMsg.set('Account created! Redirecting to login...');
        this.isLoading.set(false);
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.errorMsg.set(err.error?.message || 'Signup failed. Please try again.');
        this.isLoading.set(false);
      }
    });
  }
}
