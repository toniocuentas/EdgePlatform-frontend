

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BACKEND_API_URL } from '@utils/constants';
import { RealEstateListingResponse } from '@models/catalog';
@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  
  constructor(
    private httpClient:HttpClient
  ) { }

  public create(formdata:any): Observable<any> {
    return this.httpClient.post(`${BACKEND_API_URL}/RealEstateListing/Create`,formdata);
  }
  public edit(body:any):Observable<any>{
    return this.httpClient.put(`${BACKEND_API_URL}/RealEstateListing/Edit`,body)
  }
  public getAllListing():Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/RealEstateListing/GetAll`)
  }
  public getListingById(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/RealEstateListing/GetById/${id}`)
  }
  public delete(id:any):Observable<any>{
    return this.httpClient.get(`${BACKEND_API_URL}/api/RealEstateListing/Delete/${id}`)
  }
}
