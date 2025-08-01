import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-validate-code',
  templateUrl: './validate-code.component.html',
  styleUrls: ['./validate-code.component.css']
})
export class ValidateCodeComponent implements OnInit {

  email: string = '';
  submitted = false;

  codeForm = this.fb.group({
    codigo: ['', [Validators.required, Validators.minLength(6)]],
    nueva: ['', [Validators.required, Validators.minLength(6)]],
    repetir: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.email = params['email'] || '';
    });
  }

  resetPassword() {
    if (this.codeForm.invalid) return;

    const { codigo, nueva, repetir } = this.codeForm.value;

    if (nueva !== repetir) {
      Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
      return;
    }

    this.authService.resetPass({ email: this.email, code: codigo || '', newPassword: nueva || ''}).subscribe({
      next: (res: any) => {
        Swal.fire('¡Listo!', res.message || 'Contraseña actualizada', 'success').then(() => {
          this.router.navigate(['/auth/login']);
        });
      },
      error: (err) => {
        Swal.fire('Error', err.error?.message || 'No se pudo actualizar la contraseña', 'error');
      }
    });
  }
}

