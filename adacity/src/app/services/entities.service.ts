

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BACKEND_API_URL } from '@utils/constants';
@Injectable({
  providedIn: 'root'
})
export class EntitiesService {

  
  constructor(
    private httpClient:HttpClient
  ) { }

  public create(formdata:any): Observable<any> {
    return this.httpClient.post(`${BACKEND_API_URL}api/RealEstateListing/Create`,formdata);
  }
  public edit(body:any):Observable<any>{
    return this.httpClient.put(`${BACKEND_API_URL}api/RealEstateListing/Edit`,body)
  }
  public getAllListing():Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}api/RealEstateListing/GetAll`)
  }
  public addEvents(body:any): Observable<any> {
    return this.httpClient.post(`${BACKEND_API_URL}apl/buyer/product/events/feedback/review`,body);
  }

  public getListing(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}api/RealEstateListing/GetById=${id}`)
  }
  public delete(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/api/RealEstateListing/Delete=${id}`)
  }
}
