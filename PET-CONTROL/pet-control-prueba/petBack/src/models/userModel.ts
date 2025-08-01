// import {createPool} from 'mysql2/promise';
// import  bcryptjs from 'bcryptjs';


// // export async function connect(){
// // 	const connection = await createPool({
// // 		host: 'us-cdbr-east-03.cleardb.com',
// // 		port:3306,
// // 		user: 'b7146e3523096a',
// //      	password:'e6432e3b',
// // 		database: 'heroku_110e4ea57743945',
// // 		connectionLimit: 10
// // 	});
// // 	return connection; //devolvemos el manejador de conexion
// // }

// // import { createPool } from 'mysql2/promise';

// class UserModel {
// 	private db: any;
// 	constructor() {
// 		this.config(); //aplicamos la conexion con la BD.
// 	}

// 	async config() {//Parametro de conexion con la BD.
// 		this.db = await createPool({
// 			host: 'localhost',
// 			user: 'root',
// 			password: 'sanlorenzo',
// 			database: 'petcontroldb',
// 			connectionLimit: 10
// 		});
		
// 	}
// async confirmarUsuario(email: string) {
// 	const sql = "UPDATE usuarios SET confirmado = 1, confirmToken = NULL WHERE email = ?";
// 	const [rows]: any = await this.db.query(sql, [email]);
// 	return rows;
// }




// 	async list() {//Devuelve todas las filas de la tabla usuario
// 		//const db=this.connection;
// 		const usuarios = await this.db.query('SELECT id, nombre, apellido, dni, telefono, celular, domicilio, email, rol, perfil FROM usuarios');
// 		//console.log(usuarios[0]);
// 		//devuelve tabla mas propiedades. Solo debemos devolver tabla. Posicion 0 del array devuelto.
// 		return usuarios[0];
// 	}

// 	//Devuelve un objeto cuya fila en la tabla usuarios coincide con id.
// 	//Si no la encuentra devuelve null
// 	async findUserByDNI(dni: string) {
// 		const encontrado: any = await this.db.query('SELECT id, nombre, apellido, dni, telefono, celular, domicilio, email, rol, perfil, fecha_nacimiento FROM usuarios WHERE dni = ?', [dni]);
// 		//Ojo la consulta devuelve una tabla de una fila. (Array de array) Hay que desempaquetar y obtener la unica fila al enviar
// 		if (encontrado.length > 1)
// 			return encontrado[0][0];
// 		return null;
// 	}

// 	async findUserByID_(id:string){
// 		const found = (await this.db.query('SELECT *  FROM usuarios WHERE id = ?', [id]));
// 		return found[0][0];
		
		
// 	}

// 	public async findByResetCode(codigo: string) {
//   try {
//     const sql = 'SELECT * FROM usuarios WHERE resetCode = ?';
//     const [rows] = await this.db.query(sql, [codigo]);
//     return rows[0]; // Devuelve el primer usuario que coincida
//   } catch (error) {
//     console.error('Error al buscar por código de recuperación:', error);
//     throw error;
//   }
// }

// 	// async findUserByID_(id:string){
// 	// 	const found: any = await this.db.query('SELECT * FROM usuarios WHERE id = ?', [id]);
// 	// 	// if(found.length > 0){
		
// 	// 		return found[0][0];
// 	// 	//}
		
// 	// }

// 	// async findUserByID(id:string){
// 	// 	const found: any = await this.db.query('SELECT id, nombre, apellido, dni, telefono, celular, domicilio, email, rol, perfil, fecha_nacimiento FROM usuarios WHERE id = ?', [id]);
// 	// 	if(found.length > 0){
// 	// 		return found[0][0];
// 	// 	}
// 	// 	return null;
// 	// }
// 	async findUserByID(id:string){
// 		const found: any = await this.db.query('SELECT * FROM usuarios WHERE id = ?', [id]);
// 		if(found.length > 0){
// 			return found[0][0];
// 		}
// 		return null;
// 	}
// 	//Devuelve un objeto cuya fila en la tabla usuarios coincide con nombre.
// 	//Si no la encuentra devuelve null
// 	async findUserByName(apellido: string) {
// 		const encontrado: any = await this.db.query('SELECT * FROM usuarios WHERE apellido = ?', [apellido]);
// 		//Ojo la consulta devuelve una tabla de una fila. (Array de array) Hay que desempaquetar y obtener la unica fila al enviar
// 		if (encontrado.length > 1)
// 			return encontrado[0][0];
// 		return null;
// 	}
// 	async findUserByMail(mail: string) {
// 		const found: any = await this.db.query('SELECT * FROM usuarios WHERE email = ?', [mail]);
// 		//Ojo la consulta devuelve una tabla de una fila. (Array de array) Hay que desempaquetar y obtener la unica fila al enviar
// 		if (found.length > 1)
// 			return found[0][0];
// 		return null;
// 	}

// 	async findMail(mail: string) {
// 		const found: any = await this.db.query('SELECT * FROM usuarios WHERE email = ?', [mail]);
// 		//Ojo la consulta devuelve una tabla de una fila. (Array de array) Hay que desempaquetar y obtener la unica fila al enviar
// 		if (found.length > 1)
// 			return found[0][0];
// 		return null;
// 	}


// 	async deleteUsers(id: string) {
		
// 		const user = (await this.db.query('DELETE FROM usuarios WHERE ID = ?', [id]))[0].affectedRows;
// 		console.log(user);
// 		return user;
// 	}
// 	//Devuelve 1 si logro crear un nuevo usuario de la tabla usuarios
// 	// async create(usuario: object) {
// 	// 	const result = (await this.db.query('INSERT INTO usuarios SET ?', [usuario]))[0].affectedRows;
// 	// 	console.log(result);
// 	// 	return result;
// 	// }
// // Método para crear usuario y registrar evento de auditoría
// async create(usuario: any) {
//   const result = (await this.db.query('INSERT INTO usuarios SET ?', [usuario]))[0].affectedRows;

//   if (result > 0) {
//     // Si se creó correctamente, registramos en la auditoría
//     await this.registrarEventoAuditoria(
//       usuario.email,
//       usuario.nombre,
//       usuario.apellido,
//       usuario.perfil || 'Desconocido',
//       'Registro exitoso'
//     );
//   }


  
//   return result;
// }


// 	//Devuelve 1 si logro actualizar el usuario indicado por id
// 	// async updateUser(usuario: object, id: string) {
// 	// 	const result = (await this.db.query('UPDATE usuarios SET ? WHERE id = ?', [usuario, id]))[0].affectedRows;
// 	// 	console.log(result);
// 	// 	return result;
// 	// }

// 	async actualizarPasswordYLimpiarToken(email: string, nuevaClave: string) {
//   const sql = `UPDATE usuarios 
//                SET password = ?, resetToken = NULL, resetTokenExpires = NULL 
//                WHERE email = ?`;
//   const result = (await this.db.query(sql, [nuevaClave, email]))[0];
//   return result;
// }

// public async setResetCode(email: string, code: string, expires: Date) {
//   const sql = "UPDATE usuarios SET resetCode = ?, resetCodeExpires = ? WHERE email = ?";
//   const result = (await this.db.query(sql, [code, expires, email]))[0];
//   return result;
// }

// public async hashearPassword(password: string): Promise<string> {
//   const bcrypt = require('bcryptjs'); // o importalo arriba
//   const salt = await bcrypt.genSalt(10);
//   return await bcrypt.hash(password, salt);
// }

// public async actualizarPasswordYLimpiarCodigo(email: string, newPassword: string) {
//   const hashed = await this.hashearPassword(newPassword);
//   const sql = "UPDATE usuarios SET password = ?, resetCode = NULL, resetCodeExpires = NULL WHERE email = ?";
//   const result = (await this.db.query(sql, [hashed, email]))[0];
//   return result;
// }




// 	//Model
// 	async updatePass (usuario:object, id:string){
// 		const result = (await this.db.query('UPDATE usuarios SET password = ? WHERE id = ? ', [usuario, id]))[0].affectedRows;
// 		return result;
// 	}

// 	async updateUser( id:string,nombre:string, apellido:string, telefono:string,dni:string, celular:string, domicilio:string, email:string, password:string){
// 		const result = (await this.db.query('UPDATE usuarios SET  nombre = ? , apellido = ? , dni = ?, telefono = ? , celular = ? , domicilio = ? , email = ? ,password = ?   WHERE id = ?', [nombre, apellido,dni,  telefono, celular,domicilio, email, password, id]))[0].affectedRows;
// 		return result;

// 	}

// 	// async updateUser( id:string,nombre:string, apellido:string, telefono:string,dni:string, celular:string, domicilio:string, email:string, password:string){
// 	// 	const result = (await this.db.query('UPDATE usuarios SET  nombre = ? , apellido = ? , dni = ?, telefono = ? , celular = ? , domicilio = ? , email = ? ,password = ?   WHERE id = ?', [id,nombre, apellido,dni,  telefono, celular,domicilio, email, password]))[0].affectedRows;
// 	// 	return result;

// 	// }

// 	// async updateUser( user:object, id:string){
// 	// 	const result = (await this.db.query('UPDATE usuarios SET  ?   WHERE id = ?', [id,user]))[0].affectedRows;
// 	// 	return result;

// 	// }

// 	async actualizarUltimoIngreso(email: string) {
//   await this.db.query(
//     'UPDATE auditoria_usuarios SET ultimo_ingreso = NOW(), evento = ? WHERE usuario_email = ?',
//     ['Login exitoso', email]
//   );
// }


// 	async deleteUser(id:string){
// 		const user = (await this.db.query('DELETE  FROM usuarios WHERE id = ?', [id]))[0].affectedRows;
// 		console.log(user);
// 		return user;
// 	}



// 	 encriptPass = async(password: string): Promise<string> => {
//         const salt = await bcryptjs.genSalt(10);
//         return await bcryptjs.hash(password, salt);
//     }

	
// 	validarPassword = async function (password: string, passwordHash: string): Promise<boolean> {		
//         return await bcryptjs.compare(password, passwordHash);
//     }


// 	// Verifica si existe al menos un usuario con rol = 'owner'
// async existsOwner() {
// 	const found = await this.db.query('SELECT id FROM usuarios WHERE rol = "Owner" LIMIT 1');
// 	return found[0].length > 0;
// }

// // Verifica si existe al menos un usuario con perfil = 'Master'
// async existsMaster() {
// 	const found = await this.db.query('SELECT id FROM usuarios WHERE perfil = "Master" LIMIT 1');
// 	return found[0].length > 0;
// }

// // ✔ Al registrarse
// async registrarRegistro(usuario: any) {
//   const sql = `INSERT INTO auditoria_usuarios 
//     (usuario_email, nombre, apellido, perfil, evento, fecha_registro) 
//     VALUES (?, ?, ?, ?, 'Registro exitoso', NOW())`;

//   await this.db.query(sql, [
//     usuario.email,
//     usuario.nombre,
//     usuario.apellido,
//     usuario.perfil || 'Desconocido',
//   ]);
// }

// // ✔ Al loguearse
// async registrarIngreso(usuario: any) {
//   // Obtener si ya hay un primer ingreso
//   const [result]: any = await this.db.query(
//     'SELECT primer_ingreso FROM auditoria_usuarios WHERE usuario_email = ?',
//     [usuario.email]
//   );

//   // Si no hay primer ingreso, lo seteamos ahora
//   if (result.length && !result[0].primer_ingreso) {
//     await this.db.query(
//       `UPDATE auditoria_usuarios 
//        SET primer_ingreso = NOW(), ultimo_ingreso = NOW() 
//        WHERE usuario_email = ?`,
//       [usuario.email]
//     );
//   } else {
//     // Si ya había, actualizamos solo el último
//     await this.db.query(
//       `UPDATE auditoria_usuarios 
//        SET ultimo_ingreso = NOW() 
//        WHERE usuario_email = ?`,
//       [usuario.email]
//     );
//   }
// }

// // Registra evento en auditoría
// // Método para registrar eventos en tabla de auditoría
// async registrarEventoAuditoria(email: string, nombre: string, apellido: string, perfil: string, evento: string) {
//   const fechaHoraActual = new Date();
//   await this.db.query(
//     'INSERT INTO auditoria_usuarios (usuario_email, nombre, apellido, perfil, evento, fecha_registro, primer_ingreso, ultimo_ingreso) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
//     [email, nombre, apellido, perfil, evento, fechaHoraActual, fechaHoraActual, fechaHoraActual]
//   );
// }

// async confirmarCuenta(email: string) {
//   const result = await this.db.query('UPDATE usuarios SET confirmado = true WHERE email = ?', [email]);
//   return result[0].affectedRows > 0;
// }
// async setResetToken(email: string, token: string, expires: Date) {
//   const sql = `UPDATE usuarios SET resetToken = ?, resetTokenExpires = ? WHERE email = ?`;
//   const result = (await this.db.query(sql, [token, expires, email]))[0];
//   return result;
// }


// }
// //Exportamos el enrutador con 

// const userModel: UserModel = new UserModel();
// export default userModel;




import {createPool} from 'mysql2/promise';
import bcrypt from 'bcryptjs';

class UserModel {
  private db: any;

  constructor() {
    this.config();
  }

  async config() {
    this.db = await createPool({
      host: 'localhost',
      user: 'root',
      password: 'sanlorenzo',
      database: 'petcontroldb',
      connectionLimit: 10
    });
  }

  async confirmarUsuario(email: string) {
    const sql = "UPDATE usuarios SET confirmado = 1, confirmToken = NULL WHERE email = ?";
    const [rows]: any = await this.db.query(sql, [email]);
    return rows;
  }

  async list() {
    const usuarios = await this.db.query('SELECT id, nombre, apellido, dni, telefono, celular, domicilio, email, rol, perfil FROM usuarios');
    return usuarios[0];
  }

  async findUserByDNI(dni: string) {
    const encontrado: any = await this.db.query('SELECT id, nombre, apellido, dni, telefono, celular, domicilio, email, rol, perfil, fecha_nacimiento FROM usuarios WHERE dni = ?', [dni]);
    if (encontrado.length > 1) return encontrado[0][0];
    return null;
  }

  async findUserByID_(id: string) {
    const found = await this.db.query('SELECT * FROM usuarios WHERE id = ?', [id]);
    return found[0][0];
  }

  async findByResetCode(codigo: string) {
    const sql = 'SELECT * FROM usuarios WHERE resetCode = ?';
    const [rows] = await this.db.query(sql, [codigo]);
    return rows[0];
  }

  async findUserByID(id: string) {
    const found: any = await this.db.query('SELECT * FROM usuarios WHERE id = ?', [id]);
    if (found.length > 0) return found[0][0];
    return null;
  }

  async findUserByName(apellido: string) {
    const encontrado: any = await this.db.query('SELECT * FROM usuarios WHERE apellido = ?', [apellido]);
    if (encontrado.length > 1) return encontrado[0][0];
    return null;
  }

  async findUserByMail(mail: string) {
    const found: any = await this.db.query('SELECT * FROM usuarios WHERE email = ?', [mail]);
    if (found.length > 1) return found[0][0];
    return null;
  }

  async findMail(mail: string) {
    const found: any = await this.db.query('SELECT * FROM usuarios WHERE email = ?', [mail]);
    if (found.length > 1) return found[0][0];
    return null;
  }

  async deleteUsers(id: string) {
    const user = (await this.db.query('DELETE FROM usuarios WHERE ID = ?', [id]))[0].affectedRows;
    return user;
  }

  async create(usuario: any) {
    const result = (await this.db.query('INSERT INTO usuarios SET ?', [usuario]))[0].affectedRows;
    if (result > 0) {
      await this.registrarEventoAuditoria(
        usuario.email,
        usuario.nombre,
        usuario.apellido,
        usuario.perfil || 'Desconocido',
        'Registro exitoso'
      );
    }
    return result;
  }

//   async actualizarPasswordYLimpiarToken(email: string, nuevaClave: string) {
//     const sql = `UPDATE usuarios SET password = ?, resetToken = NULL, resetTokenExpires = NULL WHERE email = ?`;
//     const result = (await this.db.query(sql, [nuevaClave, email]))[0];
//     return result;
//   }
// async actualizarPasswordYLimpiarCodigo(email: string, newPassword: string, hashear: boolean = true) {
//   const passwordToStore = hashear ? await this.hashearPassword(newPassword) : newPassword;
  
//   return await this.pool.query(
//     "UPDATE usuarios SET password = ?, resetCode = NULL, resetCodeExpires = NULL WHERE email = ?",
//     [passwordToStore, email]
//   );
// }


  public async setResetCode(email: string, code: string, expires: Date) {
    const sql = "UPDATE usuarios SET resetCode = ?, resetCodeExpires = ? WHERE email = ?";
    const result = (await this.db.query(sql, [code, expires, email]))[0];
    return result;
  }

  public async hashearPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  public async actualizarPasswordYLimpiarCodigo(email: string, newPassword: string) {
    const hashed = await this.hashearPassword(newPassword);
    const sql = "UPDATE usuarios SET password = ?, resetCode = NULL, resetCodeExpires = NULL WHERE email = ?";
    const result = (await this.db.query(sql, [hashed, email]))[0];
    return result;
  }

  async updatePass(usuario: object, id: string) {
    const result = (await this.db.query('UPDATE usuarios SET password = ? WHERE id = ?', [usuario, id]))[0].affectedRows;
    return result;
  }

  async updateUser(id: string, nombre: string, apellido: string, telefono: string, dni: string, celular: string, domicilio: string, email: string, password: string) {
    const result = (await this.db.query('UPDATE usuarios SET nombre = ?, apellido = ?, dni = ?, telefono = ?, celular = ?, domicilio = ?, email = ?, password = ? WHERE id = ?', [nombre, apellido, dni, telefono, celular, domicilio, email, password, id]))[0].affectedRows;
    return result;
  }

  async actualizarUltimoIngreso(email: string) {
    await this.db.query(
      'UPDATE auditoria_usuarios SET ultimo_ingreso = NOW(), evento = ? WHERE usuario_email = ?',
      ['Login exitoso', email]
    );
  }

  async deleteUser(id: string) {
    const user = (await this.db.query('DELETE FROM usuarios WHERE id = ?', [id]))[0].affectedRows;
    return user;
  }

  async validarPassword(password: string, passwordHash: string): Promise<boolean> {
    return await bcrypt.compare(password, passwordHash);
  }

  async existsOwner() {
    const found = await this.db.query('SELECT id FROM usuarios WHERE rol = "Owner" LIMIT 1');
    return found[0].length > 0;
  }

  async existsMaster() {
    const found = await this.db.query('SELECT id FROM usuarios WHERE perfil = "Master" LIMIT 1');
    return found[0].length > 0;
  }

  

  async registrarRegistro(usuario: any) {
    const sql = `INSERT INTO auditoria_usuarios (usuario_email, nombre, apellido, perfil, evento, fecha_registro) VALUES (?, ?, ?, ?, 'Registro exitoso', NOW())`;
    await this.db.query(sql, [usuario.email, usuario.nombre, usuario.apellido, usuario.perfil || 'Desconocido']);
  }

  async registrarIngreso(usuario: any) {
    const [result]: any = await this.db.query('SELECT primer_ingreso FROM auditoria_usuarios WHERE usuario_email = ?', [usuario.email]);
    if (result.length && !result[0].primer_ingreso) {
      await this.db.query(`UPDATE auditoria_usuarios SET primer_ingreso = NOW(), ultimo_ingreso = NOW() WHERE usuario_email = ?`, [usuario.email]);
    } else {
      await this.db.query(`UPDATE auditoria_usuarios SET ultimo_ingreso = NOW() WHERE usuario_email = ?`, [usuario.email]);
    }
  }

  async registrarEventoAuditoria(email: string, nombre: string, apellido: string, perfil: string, evento: string) {
    const fechaHoraActual = new Date();
    await this.db.query('INSERT INTO auditoria_usuarios (usuario_email, nombre, apellido, perfil, evento, fecha_registro, primer_ingreso, ultimo_ingreso) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [email, nombre, apellido, perfil, evento, fechaHoraActual, fechaHoraActual, fechaHoraActual]);
  }

  async confirmarCuenta(email: string) {
    const result = await this.db.query('UPDATE usuarios SET confirmado = true WHERE email = ?', [email]);
    return result[0].affectedRows > 0;
  }

  async setResetToken(email: string, token: string, expires: Date) {
    const sql = `UPDATE usuarios SET resetToken = ?, resetTokenExpires = ? WHERE email = ?`;
    const result = (await this.db.query(sql, [token, expires, email]))[0];
    return result;
  }
}

const userModel: UserModel = new UserModel();
export default userModel;
