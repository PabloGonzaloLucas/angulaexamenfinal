import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";

@Injectable()

export default class LocalStorageService{
  constructor(){

  }

    // Set a value in local storage
  setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  // Get a value from local storage
  getItem(key: string): string | null {
    return localStorage.getItem(key);
  }

  // Remove a value from local storage
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  // Clear all items from local storage
  clear(): void {
    localStorage.clear();
  }

  checkToken(): boolean{
    let token = this.getItem("token");
    console.log(token)
    if(token != "" && token != null){
      return true;
    }
    else{
      return false;
    }
  }



}
