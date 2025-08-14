import {Request, Response} from 'express';
import geoModel from '../models/geoModel';



class GeoController {



public async listarPaises  (req:Request, res:Response)  {
  const paises = await geoModel.getPaises();
  return res.json(paises);
};

//    public async listarProvinciasPorPais (req:Request, res:Response)  {
//     const {paisId} = req.params
//     console.log(req.body);
//   const provincias = await geoModel.getProvinciasByPais(paisId);

//   if (provincias.lenght > 1){
//       return res.json(provincias);
//   }
  
//   return res.status(204).json({message:"No existen provincias para el código de país ingresado"});
// };

 

// public async listarLocalidadPorProvincia (req: Request, res:Response)  {
//     const {provinciaId} = req.params;
//     const  localidades  = await geoModel.getLocalidadesByProvincia(provinciaId);
//     if (localidades.length > 1){
//       return res.status(200).json(localidades);
//     }
//      else{
//           return res.status(204).json({message:"No existen localidades para el código de provincia ingresado"});
//      }
    

// };


// geoController.ts
public async listarProvinciasPorPais(req: Request, res: Response) {
  const { paisId } = req.params; // 🔹 Debe coincidir con la ruta
  try {
    const provincias = await geoModel.getProvinciasByPais(paisId);
    return res.status(200).json(provincias);
  } catch (err) {
    console.error("Error al listar provincias:", err);
    return res.status(500).json({ message: "Error al obtener provincias" });
  }
}

public async listarLocalidadesPorProvincia(req: Request, res: Response) {
  const { provinciaId } = req.params; // 🔹 Debe coincidir con la ruta
  try {
    const localidades = await geoModel.getLocalidadesByProvincia(provinciaId);
    return res.status(200).json(localidades);
  } catch (err) {
    console.error("Error al listar localidades:", err);
    return res.status(500).json({ message: "Error al obtener localidades" });
  }
}

}



const geoController = new GeoController(); 
export default geoController;
