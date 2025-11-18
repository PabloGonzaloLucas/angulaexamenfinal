import { Component, OnInit } from '@angular/core';
import { Pedido } from '../../models/Pedido';
import { Router } from '@angular/router';
import LocalStorageService from '../../services/localStorageService';
import { ServiceCubos } from '../../services/serviceCubos';

@Component({
  selector: 'app-comprasusuario.component',
  standalone: false,
  templateUrl: './comprasusuario.component.html',
  styleUrl: './comprasusuario.component.css',
})
export class ComprasusuarioComponent implements OnInit{
  public pedidos!: Array<Pedido>

  constructor(
    private _serviceCubos : ServiceCubos,
    private _localStorageService : LocalStorageService,
    private _router: Router
  ){

  }

  ngOnInit(): void {
      this._serviceCubos.getPedidosUsuario(this._localStorageService.getItem("token")).subscribe(res=>{
        this.pedidos = res
      })
  }

}
