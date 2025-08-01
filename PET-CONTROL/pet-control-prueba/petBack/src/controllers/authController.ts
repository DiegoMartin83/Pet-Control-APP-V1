import {Request, Response } from 'express';
import userModel from '../models/userModel';
import flash from "connect-flash";
import jwt from "jsonwebtoken";
//const nodemailer = require('nodemailer');
import {transporter} from '../config/mailer'
import config from '../config/config';
const dtenv = require('dotenv');
import bcrypt from "bcryptjs";



class AuthController{
//     public async login(req: Request, res: Response) {
//         const { usuario, password } = req.body; // hacemos detrucsturing y obtenemos el ID. Es decir, obtenemos una parte de un objeto JS.
//         const result = await userModel.findMail(usuario);
//         console.log(usuario, password);
//         if (!result.confirmado) {
// 			console.log(result);
// 			return res.status(403).json({ message: "Debe confirmar su correo electrónico antes de iniciar sesión." });
            
           
//         }else{

// 			if (result.confirmado && !result) {
//   			return res.status(404).json({ message: "Usuario y/o contraseña incorrectos!!" });
// }

//              const passOk = await userModel.validarPassword(password, result.password);
 

//             if (result.password== password && result.email == usuario) {
                
                
//                 if (result?.rol === "admin") {
//                     req.session.admin = true;
//                     // res.status(200).json({mssagge:"login admin ok!"});
                   
//                 }
// 				// Agregado hoy  13/07/2025
// 				if(result?.rol === "owner"){
// 					req.session.owner = true;
// 				}

// 				//Aquí agregué el "req.session.owner = false;" Pero no se si está bien
				
// 				// y además no se si debo incluir también "req.session.user = false;"
				
//                 req.session.admin = false;

// 				// Agregado hoy  13/07/2025
// 					if(result?.perfil==='Master'){
// 					console.log("resultado",result);
// 					req.session.master=true;
// 					const token: string = jwt.sign({_id:result.id, perfil:"Master"}, config.SECRETORPRIVATEKEY, {expiresIn:'1h'});
// 					return res.status(200).json({mssagge: "Bienvenido " +  result.nombre, token:token, rol:result.rol, perfil:result.perfil, id:result.id});
// 				}

// 				if(result?.perfil==='Administrativo'){
// 					console.log("resultado",result);
// 					req.session.administrativo=true;
// 					const token: string = jwt.sign({_id:result.id, perfil:"Adm"}, config.SECRETORPRIVATEKEY, {expiresIn:'1h'});
// 					return res.status(200).json({mssagge: "Bienvenido " +  result.nombre, token:token, rol:result.rol, perfil:result.perfil, id:result.id});
// 				}

// 				if(result?.perfil==='Veterinario'){
// 					console.log("resultado",result);
// 					req.session.veterinario=true;
// 					const token: string = jwt.sign({_id:result.id, perfil:"Vet"}, config.SECRETORPRIVATEKEY, {expiresIn:'1h'});
// 					return res.status(200).json({mssagge: "Bienvenido " +  result.nombre, token:token, rol:result.rol, perfil:result.perfil, id:result.id});
// 				}
                
//                 //  res.status(200).json({mssagge:"login user ok!"});
    
// 				await userModel.registrarRegistro(usuario);

//              console.log("resultado",result);

// 			 await userModel.registrarIngreso(result);

//                   const token: string = jwt.sign({ _id: result.id } ,config.SECRETORPRIVATEKEY, {expiresIn: '1h'});
//                  return res.status(200).json({ message: " Bienvenido" + result.nombre, token: token, rol:result.rol, perfil:result.perfil, id:result.id});
//             }

//             if (result.email != usuario || result.password != password) {
//                 return res.status(403).json({message:"Usuario y/o contraseña incorrectos!!"})
//             }
//             console.log(res);
       
//         }

// 		await userModel.actualizarUltimoIngreso(result.email);
       
//     }

public async login(req: Request, res: Response) {
    const { usuario, password } = req.body;
    const result = await userModel.findMail(usuario);
    console.log(usuario, password);

    // 🟥 Si el usuario no existe
    if (!result) {
        return res.status(404).json({ message: "Usuario y/o contraseña incorrectos!!" });
    }

    // 🟨 Si el usuario existe pero no confirmó su cuenta
    if (!result.confirmado) {
        return res.status(403).json({ message: "Debe confirmar su correo electrónico antes de iniciar sesión." });
    }

    // 🔐 Validamos la contraseña (aunque no esté hasheada, usamos el método igual)
    // const passOk = await userModel.validarPassword(password, result.password);
    // if (!passOk) {
    //     return res.status(403).json({ message: "Usuario y/o contraseña incorrectos!!" });
    // }
 
const passwordValida = await bcrypt.compare(password, result.password);
if (!passwordValida) {
  return res.status(403).json({ message: "Usuario y/o contraseña incorrectos!!" });
}

    // ✅ Si todo está bien, seguimos con la lógica de sesión

    // Roles y sesiones
    if (result?.rol === "admin") req.session.admin = true;
    if (result?.rol === "owner") req.session.owner = true;

    req.session.admin = false; // ⚠️ Si lo vas a desactivar, evaluá bien si lo necesitás

    // Perfiles
    if (result?.perfil === 'Master') {
        req.session.master = true;
        const token = jwt.sign({ _id: result.id, perfil: "Master" }, config.SECRETORPRIVATEKEY, { expiresIn: '1h' });
        return res.status(200).json({ mssagge: "Bienvenido " + result.nombre, token, rol: result.rol, perfil: result.perfil, id: result.id });
    }

    if (result?.perfil === 'Administrativo') {
        req.session.administrativo = true;
        const token = jwt.sign({ _id: result.id, perfil: "Adm" }, config.SECRETORPRIVATEKEY, { expiresIn: '1h' });
        return res.status(200).json({ mssagge: "Bienvenido " + result.nombre, token, rol: result.rol, perfil: result.perfil, id: result.id });
    }

    if (result?.perfil === 'Veterinario') {
        req.session.veterinario = true;
        const token = jwt.sign({ _id: result.id, perfil: "Vet" }, config.SECRETORPRIVATEKEY, { expiresIn: '1h' });
        return res.status(200).json({ mssagge: "Bienvenido " + result.nombre, token, rol: result.rol, perfil: result.perfil, id: result.id });
    }

    // Registro de ingreso e historial
    await userModel.registrarRegistro(usuario);
    await userModel.registrarIngreso(result);
    await userModel.actualizarUltimoIngreso(result.email);

    // Token general (fallback)
    const token = jwt.sign({ _id: result.id }, config.SECRETORPRIVATEKEY, { expiresIn: '1h' });
    return res.status(200).json({ message: " Bienvenido " + result.nombre, token, rol: result.rol, perfil: result.perfil, id: result.id });
}

// public async forgotPwd(req: Request, res: Response) {
//   const { usuario } = req.body;
//   try {
//     const result = await userModel.findMail(usuario);

//     if (!result) {
//       return res.status(404).json({ message: "No existe una cuenta con ese email." });
//     }

//     const resetToken = jwt.sign({ email: result.email }, config.SECRETORPRIVATEKEY, { expiresIn: '1h' });

//     const expireDate = new Date();
//     expireDate.setHours(expireDate.getHours() + 1);

//     await userModel.setResetToken(result.email, resetToken, expireDate);

//     await transporter.sendMail({
//       from: '"PET CONTROL 👻" <info@petcontrolsoftware.com>',
//       to: result.email,
//       subject: 'Recuperar contraseña - Pet Control Software',
//       html: `
//         Hola ${result.nombre},<br><br>
//         Para restablecer tu contraseña, hacé clic en el siguiente enlace:<br><br>
//         <a href="http://localhost:4200/auth/reset/${resetToken}">Restablecer contraseña</a><br><br>
//         Este enlace vence en 1 hora.
//       `
//     });

//     return res.status(200).json({ message: "Se ha enviado un correo para restablecer tu contraseña." });

//   } catch (error) {
//     console.error("Error en forgotPwd:", error);
//     return res.status(500).json({ message: "Error al procesar la solicitud." });
//   }
// }

   public async restorePwd(req: Request, res: Response) {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    // 1. Verificamos token
    const decoded: any = jwt.verify(token, config.SECRETORPRIVATEKEY);
    const email = decoded.email;

    // 2. Buscamos al usuario con ese token
    const usuario = await userModel.findMail(email);
    if (!usuario || usuario.resetToken !== token) {
      return res.status(400).json({ message: "Token inválido o expirado." });
    }

    // 3. Verificamos fecha de expiración
    const now = new Date();
    const exp = new Date(usuario.resetTokenExpires);
    if (now > exp) {
      return res.status(400).json({ message: "El enlace ha expirado." });
    }

    // 4. Actualizamos contraseña y borramos token
    // await userModel.actualizarPasswordYLimpiarToken(email, newPassword);

    return res.status(200).json({ message: "Contraseña restablecida correctamente." });

  } catch (err) {
    console.error("Error al restaurar contraseña:", err);
    return res.status(500).json({ message: "Error al procesar la solicitud." });
  }
}


	public async addUser(req: Request, res: Response) {
	const usuario = req.body;
	delete usuario.repassword;
	console.log(req.body);

	// 🔒 VALIDACIONES ACTUALES DE CONTRASEÑA Y DNI (las dejás tal como están, después las podemos ordenar)

	const patternPass = /^[A-Z][A-Za-z0-9]{6,20}$/;
	const patternDOC = /^[0-9]{7,9}$/;

	if ((usuario.password.length == 0)) {
		return res.status(403).json({ message: "No ha ingresado ninguna CONTRASEÑA!!" });
	}
	if ((usuario.password.length > 20)) {
		return res.status(403).json({ message: "Excedió el limite maximo (20) de caracteres para el campo CONTRASEÑA!!" });
	}
	if ((usuario.password.length < 6)) {
		return res.status(403).json({ message: "La contraseña debe de contener entre 6 y 20 caracteres!!" });
	}
	if (!patternPass.test(usuario.password)) {
		return res.status(403).json({ message: "Clave inválida!!, debe contener al menos un número y una mayúscula" });
	}

	if (usuario.dni.length < 1) {
		return res.status(403).json({ message: "No ha ingresado ningún DNI!!" });
	}
	if (usuario.dni.length > 8) {
		return res.status(403).json({ message: "Excedió el límite máximo (8) de dígitos para el campo DNI!!" });
	}
	if (usuario.dni.length < 7) {
		return res.status(403).json({ message: "DNI inválido, debe contener entre 7 y 8 dígitos!!" });
	}
	if (!patternDOC.test(usuario.dni)) {
		return res.status(403).json({ message: "DNI inválido, debe contener solo números, sin puntos ni espacios." });
	}

	const busqueda = await userModel.findMail(usuario.email);
	if (busqueda) {
		return res.status(403).json({ message: "El usuario ya se encuentra registrado!" });
	}

	// 🔍 VALIDAMOS SI YA EXISTE UN MASTER Y/O UN OWNER
	const existeMaster = await userModel.existsMaster();
	const existeOwner = await userModel.existsOwner();

	// ✅ ASIGNAMOS ROL Y PERFIL AUTOMÁTICAMENTE SI NO EXISTEN
	if (!existeMaster) {
		usuario.perfil = 'Master';
		usuario.rol = 'owner';
	} else if (!existeOwner) {
		usuario.rol = 'owner';
		// El perfil lo define el usuario desde el frontend
	} 
	

else {
		// ❌ Evitamos que se "cuelen" duplicados
		if (usuario.rol === 'Owner') {
			return res.status(403).json({ message: "Ya existe un OWNER registrado. No se puede crear otro." });
		}
		if (usuario.perfil === 'Master') {
			return res.status(403).json({ message: "Ya existe un perfil MASTER. No se puede crear otro." });
		}
	}

		// Eliminamos valores vacíos por seguridad
	if (usuario.rol === "") delete usuario.rol;
	if (usuario.perfil === "") delete usuario.perfil;

	// 💾 CREA EL USUARIO EN LA BASE DE DATOS
	try {

    const confirmToken = jwt.sign({ email: usuario.email }, config.SECRETORPRIVATEKEY, { expiresIn: '1d' });
		usuario.confirmToken = confirmToken;
    // Hashear la contraseña antes de crear el usuario
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(usuario.password, salt);
      usuario.password = hashedPassword;

		  const result = await userModel.create(usuario);

		

		// await transporter.sendMail({
		// 	from: '"PET CONTROL 👻" <info@petcontrolsoftware.com>',
		// 	to: usuario.email,
		// 	subject: 'Registro PET CONTROL exitoso!!',
		// 	html: `Hola ${usuario.nombre}, gracias por utilizar PET CONTROL SOFTWARE Gestión Veterinaria Online.<br><br>
        //            Ya podés ingresar al sistema desde el siguiente enlace:<br>
        //            <a href="http://localhost:4200/auth/login">Pet Control Software | Gestión Veterinaria</a>`
		// });
		await transporter.sendMail({
  			from: '"PET CONTROL 👻" <info@petcontrolsoftware.com>',
  			to: usuario.email,
  			subject: 'Confirme su cuenta en PET CONTROL',
  			html: `Hola ${usuario.nombre},<br><br>
         	Para confirmar su cuenta, haga clic en el siguiente enlace:<br>
         	<a href="http://localhost:3000/auth/confirm/${confirmToken}">Confirmar cuenta</a><br><br>
         	¡Gracias por registrarse en Pet Control!`
});


		console.log(transporter);
		return res.status(200).json({ message: 'El usuario se ha registrado con éxito!!!! Usuario: ' + usuario.nombre });

	} catch (err) {
		console.error("Error al registrar usuario:", err);
		return res.status(500).json({ message: "Error interno al registrar el usuario." });
	}
}

    
public async confirmarCuenta(req: Request, res: Response) {
  try {
    const { token } = req.params;
    const decoded: any = jwt.verify(token, config.SECRETORPRIVATEKEY);
    
    const user = await userModel.findMail(decoded.email);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    
    if (user.confirmado) {
      return res.status(400).json({ message: 'La cuenta ya fue confirmada' });
    }

    await userModel.confirmarUsuario(decoded.email); // este método lo creamos ahora
    return res.status(200).json({ message: 'Cuenta confirmada con éxito' });

  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: 'Token inválido o expirado' });
  }
}


public async checkMasterExists(req: Request, res: Response) {
  try {
    const exists = await userModel.existsMaster();
    return res.status(200).json({ exists });
  } catch (error) {
    console.error('Error al verificar existencia de MASTER:', error);
    return res.status(500).json({ message: 'Error interno al verificar Master.' });
  }
}


public async checkOwnerExists (req: Request, res: Response) {

try {

  const exists = await userModel.existsOwner();
  return res.status(200).json ({exists});
}catch(error){
  console.log('Error al verificar existencia de OWNER', error);
  return res.status(500).json({messagge:'Error interno al verificar Owner'});
}

}
public async confirmarRegistro(req: Request, res: Response) {
  const { token } = req.params;
  try {
    const decoded: any = jwt.verify(token, config.SECRETORPRIVATEKEY);
    const email = decoded.email;
    await userModel.confirmarCuenta(email);
    res.status(200).json({ message: 'Cuenta confirmada correctamente' });
  } catch (err) {
    res.status(400).json({ message: 'Token inválido o expirado' });
  }
}

// Metodo por generación de código
public async forgotPwd(req: Request, res: Response) {
  const { usuario } = req.body;
  try {
    const result = await userModel.findMail(usuario);
    if (!result) {
      return res.status(404).json({ message: "No existe una cuenta con ese email." });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expireDate = new Date();
    expireDate.setMinutes(expireDate.getMinutes() + 10);

    await userModel.setResetCode(result.email, code, expireDate);

    await transporter.sendMail({
      from: '"PET CONTROL 👻" <info@petcontrolsoftware.com>',
      to: result.email,
      subject: 'Código de recuperación - Pet Control',
      html: `
        Hola ${result.nombre},<br><br>
        Tu código para restablecer la contraseña es: <b>${code}</b><br><br>
        Este código expirará en 10 minutos.
      `
    });

    return res.status(200).json({ message: "Código enviado al correo electrónico." });

  } catch (error) {
    console.error("Error en forgotPwd:", error);
    return res.status(500).json({ message: "Error al procesar la solicitud." });
  }
}


public async verifyCodeAndResetPwd(req: Request, res: Response) {
  const { email, code, newPassword } = req.body;

  try {
    const usuario = await userModel.findMail(email);
    if (!usuario || usuario.resetCode !== code) {
      return res.status(400).json({ message: "Código inválido." });
    }

    const now = new Date();
    const exp = new Date(usuario.resetCodeExpires);
    if (now > exp) {
      return res.status(400).json({ message: "El código ha expirado." });
    }

    await userModel.actualizarPasswordYLimpiarCodigo(email, newPassword);

    return res.status(200).json({ message: "Contraseña actualizada correctamente." }); 

  } catch (err) {
    console.error("Error al restablecer contraseña:", err);
    return res.status(500).json({ message: "Error interno." });
  }
}

public async resetPassword(req: Request, res: Response) {
  const { codigo, nueva } = req.body;

  try {
    const usuario = await userModel.findByResetCode(codigo);

    if (!usuario) {
      return res.status(400).json({ message: "Código inválido o expirado." });
    }

    const now = new Date();
    const exp = new Date(usuario.resetCodeExpires);

    if (now > exp) {
      return res.status(400).json({ message: "El código ha expirado." });
    }

    // Hasheamos la nueva clave y actualizamos
    
    const nuevaHasheada = await userModel.hashearPassword(nueva);
    await userModel.actualizarPasswordYLimpiarCodigo(usuario.email, nuevaHasheada);

    return res.status(200).json({ message: "Contraseña restablecida con éxito." });

  } catch (error) {
    console.error("Error en resetPassword:", error);
    return res.status(500).json({ message: "Error al procesar la solicitud." });
  }
}

public async validateResetCode(req: Request, res: Response) {
  const { email, code, newPassword } = req.body;

  try {
    const usuario = await userModel.findMail(email);
    if (!usuario || usuario.resetCode !== code) {
      return res.status(400).json({ message: "Código inválido o incorrecto." });
    }

    const now = new Date();
    const exp = new Date(usuario.resetCodeExpires);
    if (now > exp) {
      return res.status(400).json({ message: "El código ha expirado." });
    }

    await userModel.actualizarPasswordYLimpiarCodigo(email, newPassword);

    return res.status(200).json({ message: "Contraseña actualizada correctamente." });
  } catch (err) {
    console.error("Error al validar código:", err);
    return res.status(500).json({ message: "Error en la validación." });
  }
}



    public endSession(req: Request, res: Response) {
        console.log(req.body);
        req.session.user = {};
        req.session.auth = false;
        req.session.destroy(() => console.log("Session finalizada"));
        res.redirect("/");
    }

}
    

    const authController = new AuthController();
    export default authController;