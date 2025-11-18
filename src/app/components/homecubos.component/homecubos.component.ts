import { Component, DoCheck, OnInit } from '@angular/core';
import { ServiceCubos } from '../../services/serviceCubos';
import { Cubo } from '../../models/Cubo';
import { Router } from '@angular/router';
import LocalStorageService from '../../services/localStorageService';

@Component({
  selector: 'app-homecubos',
  standalone: false,
  templateUrl: './homecubos.component.html',
  styleUrl: './homecubos.component.css',
})
export class HomecubosComponent implements OnInit, DoCheck {
  public cubos! : Array<Cubo>
  public hasToken : boolean;

  constructor(
    private _serviceCubos : ServiceCubos,
    private _localStorageService : LocalStorageService,
    private _router: Router
  )
  {
    this.cubos = new Array<Cubo>
    this.hasToken = _localStorageService.checkToken();

  }

  ngOnInit(): void {
    this.hasToken = this._localStorageService.checkToken();
    this._serviceCubos.getCubos().subscribe(res=>{
      this.cubos= res
    })
  }

  ngDoCheck(): void {
    this.hasToken = this._localStorageService.checkToken();
  }

  comprarCubo(idCubo: number): void{
    this._serviceCubos.insertarCubo(idCubo, this._localStorageService.getItem("token")).then(res=>{
      console.log(res)
      this._router.navigate(['/compras'])
    })
  }
}
