import { Router, Request, Response } from 'express';
import geoController from '../controllers/geoController';

const router = Router();

class GeoRoutes{
	public router: Router = Router();
	constructor(){
		this.config();
	}

    config():void{
		this.router.get('/',(req:Request,res:Response)=> {
            res.send('GEO ROUTES OK!!!');
            //res.render("partials/principal");
        });

        this.router.get('/paises', geoController.listarPaises);
        this.router.get('/provincias/:paisId', geoController.listarProvinciasPorPais);
        // this.router.get('/provincias/', geoController.listarProvinciasPorPais);
        this.router.get('/localidades/:provinciaId', geoController.listarLocalidadesPorProvincia);

        }
    }

    const geoRoutes = new GeoRoutes();
export default geoRoutes.router;
