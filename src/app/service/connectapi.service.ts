import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConnectapiService {

  constructor(private httpClient : HttpClient) {  }

  public getAllScheduledSmats(request: { application: string | undefined; description: string | undefined; password: string | undefined; names: string | undefined; }): Observable<any> {
    let url = 'https://localhost:44375/api/WeatherForecast';
    return this.httpClient.post<any>(url,request) 
  }
}
