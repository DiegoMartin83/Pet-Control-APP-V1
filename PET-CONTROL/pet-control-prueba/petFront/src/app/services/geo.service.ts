/*----------------GEO-------------------*/

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {Observable} from 'rxjs';
import { Pais, Provincia, Localidad } from '../models/geo';



@Injectable({
  providedIn: 'root'
})
export class GeoService {


  API_URI_GEO = 'http://localhost:3000/geo';

    constructor(private http: HttpClient, private router: Router) { }

  getPaises(): Observable<Pais[]> {
    return this.http.get<Pais[]>(`${this.API_URI_GEO}/paises`);
  }

  getProvincias(paisId: number): Observable<Provincia[]> {
    return this.http.get<Provincia[]>(`${this.API_URI_GEO}/provincias/${paisId}`);
  }

  getLocalidades(provinciaId: number): Observable<Localidad[]>  {
    return this.http.get<Localidad[]>(`${this.API_URI_GEO}/localidades/${provinciaId}`);
  }

}
