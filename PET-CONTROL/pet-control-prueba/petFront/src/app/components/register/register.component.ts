import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UsersService } from 'src/app/services/users.service';
import { GeoService } from 'src/app/services/geo.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';
import { Pais, Provincia, Localidad } from 'src/app/models/geo';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  providers: [DatePipe],
})
export class RegisterComponent implements OnInit {

  paises: Pais[] = [];
  provincias: Provincia[] = [];
  localidades: Localidad[] = [];

  showRoleAndPerfilFields: boolean = true;
  isLogin = false;

  rolesDisponibles = ['Owner', 'Admin', 'User'];
  perfilesDisponibles = ['Master', 'Administrativo', 'Veterinario'];

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    nombre: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
    apellido: ['', [Validators.required, Validators.maxLength(14), Validators.minLength(3), Validators.pattern(/^[A-Z][A-Za-z]/)]],
    dni: ['', [Validators.required, Validators.maxLength(9), Validators.minLength(7), Validators.pattern(/^[0-9]/)]],
    telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
    celular: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(8), Validators.pattern(/^[0-9]/)]],
    domicilio: [''],
    pais_id: ['', Validators.required],
    provincia_id: ['', Validators.required],
    localidad_id: ['', Validators.required],
    rol: ['', Validators.required],
    perfil: ['', Validators.required],
    password: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
    repassword: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(6), Validators.pattern(/^[A-Z][A-Za-z0-9]/)]],
  });

  user: any = {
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
    private geoService: GeoService,
    private router: Router,
    protected fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.siteKey = '6LdHTrwdAAAAACalHLJ-TDIVDTHOR8jP91yFEVLN';
    this.Size = 'Compact';
  }

  ngOnInit(): void {
    // 📌 Cargar lista de países al iniciar
    this.geoService.getPaises().subscribe({
      next: (data) => {
        this.paises = data;
      },
      error: (err) => console.error('Error al obtener países', err)
    });

    // 📌 Cargar provincias cuando cambie el país
    this.loginForm.get('pais_id')?.valueChanges.subscribe((paisId) => {
      console.log('🌎 Cambio país_id:', paisId);
      if (paisId) {
        this.geoService.getProvincias(Number(paisId)).subscribe({
          next: (data) => {
            console.log("📋 Provincias recibidas:", data); // <-- Test
            this.provincias = data;
            this.localidades = [];
            this.loginForm.patchValue({ provincia_id: null, localidad_id: null });
            this.cdr.detectChanges();
          },
          error: (err) => console.error('Error al obtener provincias', err)
        });
      } else {
        this.provincias = [];
        this.localidades = [];
      }
    });

    // 📌 Cargar localidades cuando cambie la provincia
    this.loginForm.get('provincia_id')?.valueChanges.subscribe((provinciaId) => {
      console.log('🏙 Cambio provincia_id:', provinciaId);

      if (provinciaId) {
        this.geoService.getLocalidades(Number(provinciaId)).subscribe({
          next: (data) => {
             console.log("📋 Localidades recibidas:", data); // <-- Test

            this.localidades = data;
            this.loginForm.patchValue({ localidad_id: null });
             this.cdr.detectChanges();
          },
          error: (err) => console.error('Error al obtener localidades', err)
        });
      } else {
        this.localidades = [];
      }
    });

    // ✅ Restricciones de Master
    this.oAuthService.checkMasterExists().subscribe({
      next: (resp) => {
        this.verificarUsuariosEspeciales();
        this.showRoleAndPerfilFields = resp.exists;
        console.log('Respuesta check-master:', resp);

        if (!resp.exists) {
          this.showRoleAndPerfilFields = false;
          this.loginForm.patchValue({
            rol: 'Owner',
            perfil: 'Master'
          });
          this.loginForm.get('rol')?.clearValidators();
          this.loginForm.get('perfil')?.clearValidators();
          this.loginForm.get('rol')?.updateValueAndValidity();
          this.loginForm.get('perfil')?.updateValueAndValidity();

          Swal.fire({
            title: 'Primer registro del sistema',
            text: 'Este usuario será registrado como OWNER y MASTER del sistema.',
            icon: 'info',
            confirmButtonText: 'Entendido'
          });
        } else {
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

    // ✅ Restricciones de Owner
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
        const hayOwner = usuarios.some(u => u.rol?.toLowerCase() === 'owner');
        const hayMaster = usuarios.some(u => u.perfil?.toLowerCase() === 'master');

        if (hayOwner) {
          this.rolesDisponibles = this.rolesDisponibles.filter(r => r.toLowerCase() !== 'owner');
        }
        if (hayMaster) {
          this.perfilesDisponibles = this.perfilesDisponibles.filter(p => p.toLowerCase() !== 'master');
        }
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
    this.user.rol = this.loginForm.get(['rol'])!.value;
    this.user.perfil = this.loginForm.get(['perfil'])!.value;
    this.user.email = this.loginForm.get(['email'])!.value;
    this.user.password = this.loginForm.get(['password'])!.value;
    this.repassword = this.loginForm.get(['repassword'])!.value;
    this.user.domicilio = this.loginForm.get(['domicilio'])!.value;
    (this.user as any).pais_id = this.loginForm.get(['pais_id'])!.value;
    (this.user as any).provincia_id = this.loginForm.get(['provincia_id'])!.value;
    (this.user as any).localidad_id = this.loginForm.get(['localidad_id'])!.value;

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
