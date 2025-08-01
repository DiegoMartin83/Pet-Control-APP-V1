import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  token: string = '';
  form = this.fb.group({
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  });

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.token = params['token'];
    });
  }

  resetPassword(): void {
const newPass = this.form.get('newPassword')?.value || '';
const confirmPass = this.form.get('confirmPassword')?.value || '';


    if (newPass !== confirmPass) {
      Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
      return;
    }

    this.authService.resetPassword(this.token, newPass).subscribe({
      next: res => {
        Swal.fire('Éxito', (res as any).message, 'success').then(() => {
          this.router.navigate(['/login']);
        });
      },
      error: err => {
        console.error(err);
        Swal.fire('Oops', err.error.message || 'Error al restablecer la contraseña', 'error');
      }
    });
  }
}

