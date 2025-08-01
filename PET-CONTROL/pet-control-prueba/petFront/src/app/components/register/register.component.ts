

// import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
// import { FormBuilder, Validators } from '@angular/forms';
// import { AuthService } from '../../services/auth.service';
// import { UsersService } from 'src/app/services/users.service';
// import { Router } from '@angular/router';
// import Swal from 'sweetalert2';
// import { DatePipe } from '@angular/common';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css'],
//   providers: [DatePipe],
// })
// export class RegisterComponent implements OnInit {

//   showRoleAndPerfilFields: boolean = true;
//   isLogin = false;

//   // ✅ NUEVO: arrays para roles y perfiles predeterminados
//   rolesDisponibles = ['Owner', 'Admin', 'User'];
//   perfilesDisponibles = ['Master', 'Administrativo', 'Veterinario'];

//   loginForm = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     nombre: ['',
//       [Validators.required,
//       Validators.maxLength(14),
//       Validators.minLength(3),
//       Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     apellido: ['',
//       [Validators.required,
//       Validators.maxLength(14),
//       Validators.minLength(3),
//       Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     dni: ['',
//       [Validators.required,
//       Validators.maxLength(9),
//       Validators.minLength(7),
//       Validators.pattern(/^[0-9]/)]],
//     telefono: ['',
//       [Validators.required,
//       Validators.maxLength(10),
//       Validators.minLength(8),
//       Validators.pattern(/^[0-9]/)]],
//     celular: ['',
//       [Validators.required,
//       Validators.maxLength(10),
//       Validators.minLength(8),
//       Validators.pattern(/^[0-9]/)]],
//     domicilio: ['',
//       [Validators.required,
//       Validators.maxLength(14),
//       Validators.minLength(3),
//       Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     rol: ['',
//       [Validators.required]],
//     perfil: ['',
//       [Validators.required]],
//     password: ['',
//       [Validators.required,
//       Validators.maxLength(20),
//       Validators.minLength(6),
//       Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
//     repassword: ['',
//       [Validators.required,
//       Validators.maxLength(20),
//       Validators.minLength(6),
//       Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
//   });

//   user = {
//     nombre: "", apellido: "", dni: "", telefono: "", celular: "",
//     domicilio: "", email: "", rol: "", perfil: "", password: ""
//   };

//   repassword: any = "";

//   siteKey: string;
//   Size: string;
//   isCheck: boolean = false;

//   constructor(
//     private usersService: UsersService,
//     private oAuthService: AuthService,
//     private router: Router,
//     protected fb: FormBuilder,
//     private cdr: ChangeDetectorRef
//   ) {
//     this.siteKey = '6LdHTrwdAAAAACalHLJ-TDIVDTHOR8jP91yFEVLN';
//     this.Size = 'Compact';
//   }

//   ngOnInit(): void {
//     // ✅ NUEVO: seteo automático de rol/perfil en primer registro
//     this.oAuthService.checkMasterExists().subscribe({
//       next: (resp) => {
//         this.showRoleAndPerfilFields = resp.exists;

//         if (!resp.exists) {
//           this.loginForm.patchValue({
//             rol: 'Dueño',
//             perfil: 'Master'
//           });

//           this.loginForm.get('rol')?.clearValidators();
//           this.loginForm.get('perfil')?.clearValidators();
//           this.loginForm.get('rol')?.updateValueAndValidity();
//           this.loginForm.get('perfil')?.updateValueAndValidity();

//           Swal.fire({
//             title: 'Primer registro del sistema',
//             text: 'Este usuario será registrado como OWNER y MASTER del sistema.',
//             icon: 'info',
//             confirmButtonText: 'Entendido'
//           });
//         }
//       },
//       error: (err) => {
//         console.error('Error al consultar existencia de Master', err);
//         this.showRoleAndPerfilFields = true;
//       }
//     });
//   }

//   register() {
//     this.isLogin = true;
//     this.user.nombre = this.loginForm.get(['nombre'])!.value;
//     this.user.apellido = this.loginForm.get(['apellido'])!.value;
//     this.user.dni = this.loginForm.get(['dni'])!.value;
//     this.user.telefono = this.loginForm.get(['telefono'])!.value;
//     this.user.celular = this.loginForm.get(['celular'])!.value;
//     this.user.domicilio = this.loginForm.get(['domicilio'])!.value;
//     this.user.rol = this.loginForm.get(['rol'])!.value;
//     this.user.perfil = this.loginForm.get(['perfil'])!.value;
//     this.user.email = this.loginForm.get(['email'])!.value;
//     this.user.password = this.loginForm.get(['password'])!.value;
//     this.repassword = this.loginForm.get(['repassword'])!.value;


//     if (this.user.password == this.repassword) {
//       this.oAuthService.createAccount(this.user).subscribe(
//         res => {
//           let result: any = res;
//           console.log(result.message);
//           Swal.fire({
//             icon: 'success',
//             showLoaderOnConfirm: true,
//             title: 'Registro exitoso, revise su casilla de correo!',
//             showConfirmButton: true,
//             timer: 2500
//           });
//           this.router.navigate(['auth/confirm']);
//         },
//         err => {
//           console.log(err.error.message);
//           Swal.fire('Error', err.error.message, 'error');
//         }
//       );
//     } else {
//       this.isLogin = false;
//       Swal.fire({
//         icon: 'error',
//         showLoaderOnConfirm: true,
//         title: 'Las claves no coinciden!',
//         showConfirmButton: true,
//         timer: 2500
//       });
//     }
//   }

//   confirm(cnf: any) {
//     console.log('Captcha marcado:', cnf);
//     this.isCheck = true;
//     this.cdr.detectChanges();
//   }
// }

// import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
// import { FormBuilder, Validators } from '@angular/forms';
// import { AuthService } from '../../services/auth.service';
// import { UsersService } from 'src/app/services/users.service';
// import { Router } from '@angular/router';
// import Swal from 'sweetalert2';
// import { DatePipe } from '@angular/common';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css'],
//   providers: [DatePipe],
// })
// export class RegisterComponent implements OnInit {

//   showRoleAndPerfilFields: boolean = true;
//   isLogin = false;

//   // ✅ Arrays de opciones predeterminadas (posiblemente filtradas luego)
//   rolesDisponibles = ['Owner', 'Admin', 'User'];
//   perfilesDisponibles = ['Master', 'Administrativo', 'Veterinario'];

//   loginForm = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     nombre: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     apellido: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     dni: ['', [Validators.required, Validators.maxLength(9), Validators.minLength(7), Validators.pattern(/^[0-9]/)]],
//     telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
//     celular: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
//     domicilio: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
//     rol: ['', Validators.required],
//     perfil: ['', Validators.required],
//     password: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
//     repassword: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
//   });

//   user = {
//     nombre: "", apellido: "", dni: "", telefono: "", celular: "",
//     domicilio: "", email: "", rol: "", perfil: "", password: ""
//   };

//   repassword: any = "";
//   siteKey: string;
//   Size: string;
//   isCheck: boolean = false;

//   constructor(
//     private usersService: UsersService,
//     private oAuthService: AuthService,
//     private router: Router,
//     protected fb: FormBuilder,
//     private cdr: ChangeDetectorRef
//   ) {
//     this.siteKey = '6LdHTrwdAAAAACalHLJ-TDIVDTHOR8jP91yFEVLN';
//     this.Size = 'Compact';
//   }

//   ngOnInit(): void {
//     this.oAuthService.checkMasterExists().subscribe({
//       next: (resp) => {
//         this.showRoleAndPerfilFields = resp.exists;

//         if (!resp.exists) {
//           this.loginForm.patchValue({
//             rol: 'Owner',
//             perfil: 'Master'
//           });

//           this.loginForm.get('rol')?.clearValidators();
//           this.loginForm.get('perfil')?.clearValidators();
//           this.loginForm.get('rol')?.updateValueAndValidity();
//           this.loginForm.get('perfil')?.updateValueAndValidity();

//           Swal.fire({
//             title: 'Primer registro del sistema',
//             text: 'Este usuario será registrado como OWNER y MASTER del sistema.',
//             icon: 'info',
//             confirmButtonText: 'Entendido'
//           });
//         } else {
//           // this.verificarUsuariosEspeciales(); // ✅ se llama SOLO si ya hay registros
//         }
//       },
//       error: (err) => {
//         console.error('Error al consultar existencia de Master', err);
//         this.showRoleAndPerfilFields = true;
//         // this.verificarUsuariosEspeciales();
//       }
//     });
//   }

//   // ✅ NUEVO MÉTODO - Revisa usuarios existentes y filtra Owner / Master
//   // verificarUsuariosEspeciales(): void {
//   //   this.usersService.getAllUsers().subscribe({
//   //     next: (usuarios: any[]) => {
//   //       const hayOwner = usuarios.some(u => u.rol.toLowerCase() === 'owner');
//   //       const hayMaster = usuarios.some(u => u.perfil.toLowerCase() === 'master');

//   //       if (hayOwner) {
//   //         this.rolesDisponibles = this.rolesDisponibles.filter(r => r.toLowerCase() !== 'owner');
//   //       }

//   //       if (hayMaster) {
//   //         this.perfilesDisponibles = this.perfilesDisponibles.filter(p => p.toLowerCase() !== 'master');
//   //       }
//   //     },
//   //     error: (err) => {
//   //       console.error('Error al verificar roles/perfiles únicos:', err);
//   //     }
//   //   });
//   // }



//   register() {
//     this.isLogin = true;
//     this.user.nombre = this.loginForm.get(['nombre'])!.value;
//     this.user.apellido = this.loginForm.get(['apellido'])!.value;
//     this.user.dni = this.loginForm.get(['dni'])!.value;
//     this.user.telefono = this.loginForm.get(['telefono'])!.value;
//     this.user.celular = this.loginForm.get(['celular'])!.value;
//     this.user.domicilio = this.loginForm.get(['domicilio'])!.value;
//     this.user.rol = this.loginForm.get(['rol'])!.value;
//     this.user.perfil = this.loginForm.get(['perfil'])!.value;
//     this.user.email = this.loginForm.get(['email'])!.value;
//     this.user.password = this.loginForm.get(['password'])!.value;
//     this.repassword = this.loginForm.get(['repassword'])!.value;

//     if (this.user.password == this.repassword) {
//       this.oAuthService.createAccount(this.user).subscribe(
//         res => {
//           Swal.fire({
//             icon: 'success',
//             title: 'Registro exitoso, revise su casilla de correo!',
//             timer: 2500
//           });
//           this.router.navigate(['auth/confirm']);
//         },
//         err => {
//           Swal.fire('Error', err.error.message, 'error');
//         }
//       );
//     } else {
//       this.isLogin = false;
//       Swal.fire({
//         icon: 'error',
//         title: 'Las claves no coinciden!',
//         timer: 2500
//       });
//     }
//   }

//   confirm(cnf: any) {
//     this.isCheck = true;
//     this.cdr.detectChanges();
//   }
// }

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UsersService } from 'src/app/services/users.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  providers: [DatePipe],
})
export class RegisterComponent implements OnInit {

  showRoleAndPerfilFields: boolean = true;
  isLogin = false;

  // ✅ Arrays iniciales de opciones (se filtran luego si hace falta)
  rolesDisponibles = ['Owner', 'Admin', 'User'];
  perfilesDisponibles = ['Master', 'Administrativo', 'Veterinario'];

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    nombre: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
    apellido: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
    dni: ['', [Validators.required, Validators.maxLength(9), Validators.minLength(7), Validators.pattern(/^[0-9]/)]],
    telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
    celular: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
    domicilio: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
    rol: ['', Validators.required],
    perfil: ['', Validators.required],
    password: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
    repassword: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
  });

  user = {
    nombre: "", apellido: "", dni: "", telefono: "", celular: "",
    domicilio: "", email: "", rol: "", perfil: "", password: ""
  };

  repassword: any = "";
  siteKey: string;
  Size: string;
  isCheck: boolean = false;

  constructor(
    private usersService: UsersService,
    private oAuthService: AuthService,
    private router: Router,
    protected fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.siteKey = '6LdHTrwdAAAAACalHLJ-TDIVDTHOR8jP91yFEVLN';
    this.Size = 'Compact';
  }

  // ngOnInit(): void {
  //   this.oAuthService.checkMasterExists().subscribe({
  //     next: (resp) => {
  //       this.showRoleAndPerfilFields = resp.exists;

  //       if (!resp.exists) {
  //         // Si no existe master, es el primer usuario: se fuerza rol/perfil
  //         this.loginForm.patchValue({
  //           rol: 'Owner',
  //           perfil: 'Master'
  //         });

  //         this.loginForm.get('rol')?.clearValidators();
  //         this.loginForm.get('perfil')?.clearValidators();
  //         this.loginForm.get('rol')?.updateValueAndValidity();
  //         this.loginForm.get('perfil')?.updateValueAndValidity();

  //         Swal.fire({
  //           title: 'Primer registro del sistema',
  //           text: 'Este usuario será registrado como OWNER y MASTER del sistema.',
  //           icon: 'info',
  //           confirmButtonText: 'Entendido'
  //         });
  //       } else {
  //         // Si ya hay usuarios, reviso y filtro roles/perfiles
  //         this.verificarUsuariosEspeciales();
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Error al consultar existencia de Master', err);
  //       this.showRoleAndPerfilFields = true;
  //       this.verificarUsuariosEspeciales();
  //     }
  //   });
  // }

  ngOnInit(): void {
  this.oAuthService.checkMasterExists().subscribe({
    next: (resp) => {
      this.verificarUsuariosEspeciales();
      this.showRoleAndPerfilFields = resp.exists;
      console.log('Respuesta check-master:', resp);

      if (!resp.exists) {
        // ✅ No existe un usuario master: ocultamos campos y seteamos valores fijos
        this.showRoleAndPerfilFields = false;

        this.loginForm.patchValue({
          rol: 'Owner',
          perfil: 'Master'
        });

        // Eliminamos validadores para esos campos
        this.loginForm.get('rol')?.clearValidators();
        this.loginForm.get('perfil')?.clearValidators();
        this.loginForm.get('rol')?.updateValueAndValidity();
        this.loginForm.get('perfil')?.updateValueAndValidity();

        // ✅ Advertencia visual para primer usuario
        Swal.fire({
          title: 'Primer registro del sistema',
          text: 'Este usuario será registrado como OWNER y MASTER del sistema.',
          icon: 'info',
          confirmButtonText: 'Entendido'
        });
      } else {
        // ✅ Ya hay un Master: mostramos campos y aplicamos restricciones
        this.showRoleAndPerfilFields = true;
        this.verificarUsuariosEspeciales();
      }


    },
    error: (err) => {
      console.error('Error al consultar existencia de Master', err);
      this.showRoleAndPerfilFields = true;
      this.verificarUsuariosEspeciales();
    }


  });

  this.oAuthService.checkOwnerExists().subscribe({
  next: (resp) => {
    console.log('🔍 checkOwnerExists RESPUESTA:', resp);
    const hayOwner = resp.exists;

    if (hayOwner) {
      this.rolesDisponibles = this.rolesDisponibles.filter(r => r.toLowerCase() !== 'owner');
      console.log('❌ Se eliminó "Owner" del combo de roles');
    }
  },
  error: (err) => {
    console.error('⚠️ Error al verificar existencia de Owner:', err);
  }
});


}


  // ✅ Revisa si ya hay usuario con rol Owner o perfil Master
  verificarUsuariosEspeciales(): void {
    this.usersService.getAllUsers().subscribe(
      (usuarios: any[]) => {
        const hayOwner = usuarios.some(u => u.rol?.toLowerCase() === 'owner' );
        const hayMaster = usuarios.some(u => u.perfil?.toLowerCase() === 'master');

        if (hayOwner) {
          this.rolesDisponibles = this.rolesDisponibles.filter(r => r.toLowerCase() !== 'owner');
        }

        if (hayMaster) {
          this.perfilesDisponibles = this.perfilesDisponibles.filter(p => p.toLowerCase() !== 'master');
        }

        // if (hayOwner || hayMaster) {
        //   Swal.fire({
        //     icon: 'warning',
        //     title: 'Restricción activa',
        //     text: 'Ya existe un usuario con rol OWNER o perfil MASTER. No se podrán seleccionar nuevamente.',
        //     confirmButtonText: 'Entendido'
        //   });
        // }
      },
      error => {
        console.error('Error al obtener usuarios', error);
      }
    );
  }

  register() {
    this.isLogin = true;
    this.user.nombre = this.loginForm.get(['nombre'])!.value;
    this.user.apellido = this.loginForm.get(['apellido'])!.value;
    this.user.dni = this.loginForm.get(['dni'])!.value;
    this.user.telefono = this.loginForm.get(['telefono'])!.value;
    this.user.celular = this.loginForm.get(['celular'])!.value;
    this.user.domicilio = this.loginForm.get(['domicilio'])!.value;
    this.user.rol = this.loginForm.get(['rol'])!.value;
    this.user.perfil = this.loginForm.get(['perfil'])!.value;
    this.user.email = this.loginForm.get(['email'])!.value;
    this.user.password = this.loginForm.get(['password'])!.value;
    this.repassword = this.loginForm.get(['repassword'])!.value;

    if (this.user.password == this.repassword) {
      this.oAuthService.createAccount(this.user).subscribe(
        res => {
          Swal.fire({
            icon: 'success',
            title: 'Registro exitoso, revise su casilla de correo!',
            timer: 2500
          });
          this.router.navigate(['auth/confirm']);
        },
        err => {
          Swal.fire('Error', err.error.message, 'error');
        }
      );
    } else {
      this.isLogin = false;
      Swal.fire({
        icon: 'error',
        title: 'Las claves no coinciden!',
        timer: 2500
      });
    }
  }

  confirm(cnf: any) {
    this.isCheck = true;
    this.cdr.detectChanges();
  }
}
