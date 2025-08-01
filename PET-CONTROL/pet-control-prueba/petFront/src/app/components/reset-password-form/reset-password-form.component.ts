import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reset-password-form',
  templateUrl: './reset-password-form.component.html',
  styleUrls: ['./reset-password-form.component.css']
})
export class ResetPasswordFormComponent {
  codigo: string = '';

  resetForm = this.fb.group({
    nueva: ['', [Validators.required, Validators.minLength(8)]],
    confirmar: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {
    // Captura el código desde la URL
    this.codigo = this.route.snapshot.params['codigo'] || '';
  }

  cambiarClave() {
    const nuevaClave = this.resetForm.get('nueva')?.value || '';
    const confirmarClave = this.resetForm.get('confirmar')?.value || '';

    if (nuevaClave !== confirmarClave) {
      Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
      return;
    }

    this.authService.resetPassword(this.codigo, nuevaClave).subscribe(
      (res: any) => {
        Swal.fire('Listo!', (res as { message: string }).message || 'Contraseña actualizada', 'success');
        this.router.navigate(['/auth/login']);
      },
      (err) => {
        Swal.fire('Error', err.error?.message || 'No se pudo cambiar la clave', 'error');
      }
    );
  }
}
