import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import LocalStorageService from '../../services/localStorageService';
import { ServiceCubos } from '../../services/serviceCubos';
import { Usuario } from '../../models/Usuario';

@Component({
  selector: 'app-perfil.component',
  standalone: false,
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {
  public usuario! : Usuario

  constructor(
    private _serviceCubos : ServiceCubos,
    private _localStorageService : LocalStorageService,
    private _router: Router
  )
  {

  }

  ngOnInit(): void {
    this._serviceCubos.getPerfil(this._localStorageService.getItem("token")).subscribe(res=> {
      this.usuario= res
    })
  }
}
