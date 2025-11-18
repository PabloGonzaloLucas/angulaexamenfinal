import { Component, DoCheck, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/serviceCubos';
import { Cubo } from '../../models/Cubo';
import { ActivatedRoute, Params, Router } from '@angular/router';
import LocalStorageService from '../../services/localStorageService';

@Component({
  selector: 'app-cubosmarca',
  standalone: false,
  templateUrl: './cubosmarca.component.html',
  styleUrl: './cubosmarca.component.css',
})
export class CubosmarcaComponent implements OnInit, DoCheck {
  public cubos! : Array<Cubo>
  public hasToken : boolean;
  public marca! : string;
  constructor(
    private _serviceCubos : ServiceCubos,
    private _localStorageService : LocalStorageService,
    private _router: Router,
    private _activeRoute: ActivatedRoute,
  )
  {
    this.cubos = new Array<Cubo>
    this.hasToken = _localStorageService.checkToken();

  }

  ngOnInit(): void {
    this.hasToken = this._localStorageService.checkToken();
    this._activeRoute.params.subscribe((parametros: Params) => {
        //dentro de params recibimos los parametros por su name
        //en este ejemplo, el parametro es opcional
        if(parametros['marca'] != null){
          //el parametro siempre es string;
          this.marca = parametros['marca'];
        }
    })
    console.log("Marca",this.marca)
    this._serviceCubos.getCubosMarca(this.marca).subscribe(res=>{
      console.log(res)
      this.cubos= res
    })
  }

  ngDoCheck(): void {
    this.hasToken = this._localStorageService.checkToken();
    // this._activeRoute.params.subscribe((parametros: Params) => {
    //     //dentro de params recibimos los parametros por su name
    //     //en este ejemplo, el parametro es opcional
    //     if(parametros['marca'] != null){
    //       //el parametro siempre es string;
    //       this.marca = parametros['marca'];
    //     }
    // })
    // console.log("Marca",this.marca)
    this._serviceCubos.getCubosMarca(this.marca).subscribe(res=>{
      console.log(res)
      this.cubos= res
    })
  }

  comprarCubo(idCubo: number): void{
    this._serviceCubos.insertarCubo(idCubo, this._localStorageService.getItem("token")).then(res=>{
      console.log(res)
      this._router.navigate(['/compras'])
    })
  }
}
