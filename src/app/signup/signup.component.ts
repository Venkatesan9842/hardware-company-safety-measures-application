import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConnectapiService } from '../service/connectapi.service';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';




@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule,FormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule],
  templateUrl: './signup.component copy 2.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent { 
  application:string | undefined;
  description:string | undefined;
  password:string | undefined;
  names:string | undefined;
  data: any;
  @Output() optionSelected: EventEmitter<any> = new EventEmitter<any>();
name: any;

  constructor(private connect : ConnectapiService){

  }

  gtoservice(){
    let request = { 
      "application" : this.application,
      "description" : this.description,
      "password": this.password,
      "names": this.names
    }
this.connect.getAllScheduledSmats(request).subscribe(res => {
console.log(res);
this.data = res
this.optionSelected.emit(this.data);
})


  }
}





