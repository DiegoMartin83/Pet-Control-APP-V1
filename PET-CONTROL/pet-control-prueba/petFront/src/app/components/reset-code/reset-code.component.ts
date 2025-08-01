import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reset-code',
  templateUrl: './reset-code.component.html',
  styleUrls: ['./reset-code.component.css']
})
export class ResetCodeComponent implements OnInit {

  resetForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    code: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(6)]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const emailFromQuery = this.route.snapshot.queryParamMap.get('email');
    if (emailFromQuery) {
      this.resetForm.patchValue({ email: emailFromQuery });
    }
  }

  onSubmit(): void {
    const form = this.resetForm.value;

    if (form.newPassword !== form.confirmPassword) {
      Swal.fire({
        icon: 'warning',
        title: 'Las contraseñas no coinciden',
        confirmButtonText: 'Aceptar'
      });
      return;
    }

    this.authService.validateCodeAndReset({
      email: form.email,
      code: form.code,
      newPassword: form.newPassword
    }).subscribe({
      next: res => {
        Swal.fire({
          icon: 'success',
          title: (res as { message: string }).message || 'Contraseña restablecida con éxito',
          timer: 2000,
          showConfirmButton: false
        });
        this.router.navigate(['/auth/login']);
      },
      error: err => {
        Swal.fire({
          icon: 'error',
          title: 'Error al restablecer la contraseña',
          text: err.error?.message || 'Verificá el código e intentá de nuevo',
          confirmButtonText: 'Aceptar'
        });
      }
    });
  }
}
