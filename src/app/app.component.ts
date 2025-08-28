import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import {MatTableModule} from '@angular/material/table';
import { FormsModule } from "@angular/forms";
import {ReactiveFormsModule } from "@angular/forms";
import { SignupComponent } from "./signup/signup.component";
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatFormFieldModule, MatSelectModule, CommonModule, MatTableModule, FormsModule, ReactiveFormsModule, SignupComponent,],
  templateUrl:'./app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MDH-dashboard';
  displayedColumns: string[] = ['name', 'weight', 'symbol', 'names'];
  dataSource = ELEMENT_DATA;
  widthmaintain = window.innerWidth;
  toRedirect: boolean =false;
  data: any;
gotohome: any;
islistVisible: any;
list: any;
foods: any;
task: any;
constructor(private router: Router){

}



  ngOnInit(){

  }

  gotoSignup(){
    // this.router.navigate(['signUp']);
    this.toRedirect =true
  }

  getValue(data: any){
    this.data =data
  }
}

export interface PeriodicElement {
  name: string;
  weight: number;
  symbol: string;
  names: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {name: 'Hydrogen', weight: 1.0079, symbol: 'H', names: 'Hybrogen'},
  {name: 'Helium', weight: 4.0026, symbol: 'He', names:'helim'},
  {name: 'Lithium', weight: 6.941, symbol: 'Li', names:'lithium'},
  {name: 'Beryllium', weight: 9.0122, symbol: 'Be',names:'beryllium'},
  {name: 'Boron', weight: 10.811, symbol: 'B', names:'berllium'},
  // {name: 'Hybrogen', weight: 1.008, symbol: "H",names:'hybrogen'}
];




