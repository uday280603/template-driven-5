import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";









@Injectable({
    providedIn : 'root'
})
export class SnackbarService{

    constructor(private _sanckbar : MatSnackBar){}

    openSnackbar(msg : string){
        this._sanckbar.open(msg ,'Close',{
            verticalPosition :'bottom',
            horizontalPosition :'center',
            duration : 3000
        })
    }

}