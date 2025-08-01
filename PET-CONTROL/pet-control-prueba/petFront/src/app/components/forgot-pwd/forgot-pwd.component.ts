import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {AuthService} from '../../services/auth.service';
import { AbstractControl,FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-forgot-pwd',
  templateUrl: './forgot-pwd.component.html',
  styleUrls: ['./forgot-pwd.component.css']
})
export class ForgotPwdComponent implements OnInit {

  isLogin = false;
  loginForm = this.fb.group({
  //ahora lo descomento
    // recaptcha: ['', Validators.required],
    usuario: ['', [Validators.required, Validators.email]],
  });
  user = {usuario: ""};




  constructor(private oAuthService: AuthService, private router: Router , protected fb: FormBuilder) { }

  ngOnInit(): void {
  }


// forgotPwd() {
//   this.isLogin = true;
//   this.user.usuario = this.loginForm.get('usuario')?.value || "";

//   if (!this.user.usuario) {
//     Swal.fire({
//       icon: 'warning',
//       title: 'Por favor ingrese su correo electrónico.',
//       confirmButtonText: 'Aceptar',
//       confirmButtonColor: '#3085d6',
//     });
//     this.isLogin = false;
//     return;
//   }

//   this.oAuthService.forgotPwd(this.user).subscribe(
//     (res: any) => {
//       Swal.fire({
//         icon: 'success',
//         title: '¡Listo!',
//         text: 'Te enviamos un enlace a tu correo para restablecer tu contraseña.',
//         confirmButtonText: 'Aceptar',
//         confirmButtonColor: '#3085d6',
//       }).then(() => {
//         this.router.navigate(['/auth/login']);
//       });
//       this.isLogin = false;
//     },
//     (err: any) => {
//       console.error(err);
//       Swal.fire({
//         icon: 'error',
//         title: 'Error',
//         text: err.error.message || 'No pudimos procesar tu solicitud.',
//         confirmButtonText: 'Aceptar',
//         confirmButtonColor: '#d33',
//       });
//       this.isLogin = false;
//     }
//   );
// }

// forgotPwd() {
//   this.user.usuario = this.loginForm.get(['usuario'])!.value || '';

//   this.oAuthService.forgotPwd(this.user).subscribe({
//     next: res => {
//       Swal.fire({
//         icon: 'success',
//         title: 'Revisa tu casilla de correo',
//         text: 'Te enviamos un enlace para restablecer la clave',
//         confirmButtonColor: '#3085d6',
//         confirmButtonText: 'Aceptar'
//       });
//     },
//     error: err => {
//       console.error(err);
//       Swal.fire({
//         icon: 'error',
//         title: 'Ooops...',
//         text: err.error?.message || 'Error al enviar el correo de recuperación',
//         confirmButtonColor: '#d33',
//         confirmButtonText: 'Aceptar'
//       });
//     }
//   });
// }

forgotPwd() {
  const email = this.loginForm.get('usuario')?.value || '';

  this.oAuthService.forgotPwd({ usuario: email }).subscribe(
    (res: any) => {
      Swal.fire('Código enviado', res?.message || 'Revisá tu correo electrónico', 'success');
      // Redirige al form de ingreso de código, si lo tenés:
      this.router.navigate(['/auth/validate-code'], { queryParams: { email } });
    },
    (err) => {
      Swal.fire('Error', err.error?.message || 'Error al enviar el código', 'error');
    }
  );
}



}
