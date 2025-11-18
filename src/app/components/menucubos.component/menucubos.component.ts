import { Component, DoCheck, OnInit } from '@angular/core';
import LocalStorageService from '../../services/localStorageService';
import { ServiceCubos } from '../../services/serviceCubos';
import { Cubo } from '../../models/Cubo';
import { Router } from '@angular/router';


@Component({
  selector: 'app-menucubos',
  standalone: false,
  templateUrl: './menucubos.component.html',
  styleUrl: './menucubos.component.css',
})
export class MenucubosComponent implements OnInit, DoCheck {
  public marcas! : Array<string>
  public hasToken : boolean;

  constructor(
    private _serviceCubos : ServiceCubos,
    private _localStorageService : LocalStorageService,
    private _router: Router
  )
  {
    this.marcas = new Array<string>
    this.hasToken = _localStorageService.checkToken();

  }

  ngOnInit(): void {
    this.hasToken = this._localStorageService.checkToken();
    this._serviceCubos.getMarcas().subscribe(res=>{
      this.marcas= res
    })
  }

  ngDoCheck(): void {
    this.hasToken = this._localStorageService.checkToken();
  }

  logout():void{
    this._serviceCubos.logout()
    console.log("deslogueado")
    this.hasToken = false;
    this._router.navigate(['/'])
  }

}
