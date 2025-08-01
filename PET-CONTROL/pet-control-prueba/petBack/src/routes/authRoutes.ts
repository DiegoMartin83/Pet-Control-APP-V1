import { Router, Request, Response } from 'express';
import authController from '../controllers/authController';

class AuthRoutes {
  public router: Router = Router();

  constructor() {
    this.config();
  }

  config(): void {
    // Ruta principal de prueba
    this.router.get('/', (req: Request, res: Response) => {
      req.session.auth = false;
      req.session.user = {};
      res.send('Auth ROUTES OK!!!');
    });

    // 📌 Autenticación
    this.router.post('/signin', authController.login);
    this.router.post('/signup', authController.addUser);

    // 📌 Confirmación de cuenta
    this.router.get('/confirmar/:token', authController.confirmarRegistro);
    this.router.get('/confirm/:token', authController.confirmarCuenta);

    // 📌 Verificación de existencia de perfil MASTER
    this.router.get('/check-master', authController.checkMasterExists);

    //Verificación de exixtencia de rol OWNER

    this.router.get ('/check-own', authController.checkOwnerExists);

    // 🔐 Recuperación de contraseña (flujo por código de 6 dígitos)

    // Paso 1 - Solicita el código de recuperación
    this.router.put('/forgot', authController.forgotPwd);

    // Paso 2 - Verifica el código y cambia la contraseña
    this.router.post('/reset-password', authController.resetPassword);

    // Extras (opcional)
    this.router.post('/validate-reset-code', authController.validateResetCode);
    this.router.post('/reset-code', authController.verifyCodeAndResetPwd);

    this.router.post('/validate-reset-code', authController.verifyCodeAndResetPwd);


    // Si más adelante querés habilitar el flujo por TOKEN en link email, usás estas dos:
    // this.router.put('/forgot', authController.forgotPwd);  // genera token y manda link
    // this.router.put('/restore/:token', authController.restorePwd); // cambia clave desde link
  }
}

// Exportamos el enrutador listo para usar
const authRoutes = new AuthRoutes();
export default authRoutes.router;