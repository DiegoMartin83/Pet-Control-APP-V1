import {createPool} from 'mysql2/promise';



class GeoModel {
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
 

async getPaises () {
  const paises = await this.db.query('SELECT id, nombre FROM paises');
  return paises[0] ;
};
 // geoModel.ts
async getProvinciasByPais(paisId: string) {
  const [rows]: any = await this.db.query(
    'SELECT id, nombre FROM provincias WHERE pais_id = ?',
    [paisId]
  );
  return JSON.parse(JSON.stringify(rows)); // 🔹 Convierte RowDataPacket a array plano
}

async getLocalidadesByProvincia(provinciaId: string) {
  const [rows]: any = await this.db.query(
    'SELECT id, nombre FROM localidades WHERE provincia_id = ?',
    [provinciaId]
  );
  return JSON.parse(JSON.stringify(rows)); // 🔹 Convierte RowDataPacket a array plano
}

// async getProvinciasByPais(paisId:string) {
//   const found: any = await this.db.query('SELECT id, nombre FROM provincias WHERE pais_id = ?', [paisId]);
//  if (found.length > 1){
//     return found;
//  }
//   return null;
// };


// async getLocalidadesByProvincia(provinciaId: string)  {
//   const found: any = await this.db.query('SELECT id, nombre FROM localidades WHERE provincia_id = ?', [provinciaId]);
//   if (found.length > 1){
//     return found;
//   }
  
// };

// }
}
  const geoModel: GeoModel = new GeoModel();
  export default geoModel;

