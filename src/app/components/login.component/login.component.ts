import { Component } from '@angular/core';
import { ServiceCubos } from '../../services/serviceCubos';
import LocalStorageService from '../../services/localStorageService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  public email!: string
  public password!: string

  constructor(
    private _serviceCubos: ServiceCubos,
    private _serviceLocalStorage : LocalStorageService,
    private _router : Router
  ) {

  }

  iniciarSesion() : void{
    let user = {
      "email" : this.email,
      "password" : this.password
    }

    this._serviceCubos.login(user).subscribe(res=> {
      if(res.response){
        console.log(res);
        this._serviceLocalStorage.setItem("token", res.response)
        this._serviceLocalStorage.setItem("userName", user.email)
        this._serviceLocalStorage.setItem("password", user.password)
      }
      if(this._serviceLocalStorage.checkToken()){
        console.log("TOKEEEN!", this._serviceLocalStorage.getItem("token"))
        this._router.navigate(['/perfil'])
      }
      else{
        console.log("NO TOKEN :(")
      }
    })


  }

}
