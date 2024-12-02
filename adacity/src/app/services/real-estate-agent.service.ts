

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BACKEND_API_URL } from '@utils/constants';
@Injectable({
  providedIn: 'root'
})
export class RealEstateAgentService {

  
  constructor(
    private httpClient:HttpClient
  ) { }

  public create(formdata:any): Observable<any> {
    return this.httpClient.post(`${BACKEND_API_URL}RealEstateAgent/Create`,formdata);
  }
  public edit(body:any):Observable<any>{
    return this.httpClient.put(`${BACKEND_API_URL}/RealEstateAgent/Edit`,body)
  }
  public getAllAgent():Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/RealEstateAgent/GetAll`)
  }
  public getListingById(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/RealEstateAgent/GetById/${id}`)
  }
  public delete(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/api/RealEstateAgent/Delete/${id}`)
  }
}
