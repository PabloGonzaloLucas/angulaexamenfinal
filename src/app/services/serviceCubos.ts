import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {  Observable, map } from "rxjs";
import { environment } from "../../environments/environment.development";
import { Cubo } from "../models/Cubo";
import LocalStorageService from "./localStorageService";
import { Usuario } from "../models/Usuario";
import { Pedido } from "../models/Pedido";
import axios from "axios";


@Injectable()
export class ServiceCubos{
  constructor(private _http: HttpClient, private _serviceLocalStorage: LocalStorageService){}

  getCubos(): Observable<Array<Cubo>> {
    let request = "api/Cubos/";
    let url = environment.urlCubos + request;
    return this._http.get<Array<Cubo>>(url);

  }

  getMarcas(): Observable<Array<string>> {
    let request = "api/Cubos/Marcas";
    let url = environment.urlCubos + request;
    return this._http.get<Array<string>>(url);

  }
  getCubosMarca(marca: string): Observable<Array<Cubo>> {
    let request = "api/Cubos/CubosMarca/"+marca;
    let url = environment.urlCubos + request;
    return this._http.get<Array<Cubo>>(url);
  }

  getPerfil(token: string | null): Observable<Usuario>{
    let request = "api/Manage/PerfilUsuario";
    let url = environment.urlCubos + request;
    let header = new HttpHeaders().set("Authorization", "bearer "+token);
    return this._http.get<Usuario>(url, {headers: header});
  }

  login(user: {email: string, password: string}) : Observable<any>{
    let json = JSON.stringify(user)
    let url = environment.urlCubos + "api/Manage/Login"
    let header = new HttpHeaders().set("content-type", "application/json");
    return this._http.post(url,json,{headers: header});
  }

  logout() : void{
    this._serviceLocalStorage.removeItem("token");
    this._serviceLocalStorage.removeItem("userName");
    this._serviceLocalStorage.removeItem("password");
  }

  getPedidosUsuario(token: string | null): Observable<Array<Pedido>>{
    let request = "api/Compra/ComprasUsuario";
    let url = environment.urlCubos + request;
    let header = new HttpHeaders().set("Authorization", "bearer "+token);
    return this._http.get<Array<Pedido>>(url, {headers: header});
  }

  // insertarCubo(idCubo: number, token: string | null): Observable<any>{
  //   let json = JSON.stringify({})
  //   let url = environment.urlCubos + "api/Compra/InsertarPedido/"+idCubo
  //   let header = new HttpHeaders({
  //     Authorization: 'Bearer '+token,
  //   }).set("content-type", "application/json")
  //   console.log(header)
  //   return this._http.post(url,json,{headers: header});
  // }

  insertarCubo(idCubo: number, token: string | null): Promise<any>{
    return new Promise(function(resolve){
    let url = environment.urlCubos+"api/Compra/InsertarPedido/"+idCubo;
    axios.post(url, {}, {
      headers:{
          Authorization: "Bearer " + token
      }
    })
    .then(data => {
      console.log(data);
      resolve(data)
      })
    })
  }
}
