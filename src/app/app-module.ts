import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { ServiceCubos } from './services/serviceCubos';
import { FormsModule } from '@angular/forms';
import { MenucubosComponent } from './components/menucubos.component/menucubos.component';
import { HomecubosComponent } from './components/homecubos.component/homecubos.component';
import LocalStorageService from './services/localStorageService';
import { CubosmarcaComponent } from './components/cubosmarca.component/cubosmarca.component';
import { LoginComponent } from './components/login.component/login.component';
import { PerfilComponent } from './components/perfil.component/perfil.component';
import { ComprasusuarioComponent } from './components/comprasusuario.component/comprasusuario.component';

@NgModule({
  declarations: [
    App,
    MenucubosComponent,
    HomecubosComponent,
    CubosmarcaComponent,
    LoginComponent,
    PerfilComponent,
    ComprasusuarioComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    ServiceCubos,
    LocalStorageService
  ],
  bootstrap: [App]
})
export class AppModule { }
