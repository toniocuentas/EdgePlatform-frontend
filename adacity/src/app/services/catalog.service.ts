

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BACKEND_API_URL } from '@utils/constants';
import { CheckDfListingResponse, dfListingModel, GetAllRealEstateListingResponse, GetDFListingImagesResponse, GetRealEstateDetailResponse, GetVideoUrlResponse } from '@models/catalog';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private http = inject(HttpClient)

  create(formdata:any) {
    return this.http.post(`${BACKEND_API_URL}/RealEstateListing/Create`,formdata);
  }

  edit(body:any) {
    return this.http.put(`${BACKEND_API_URL}/RealEstateListing/Edit`,body)
  }

  getAllListing() {
    return this.http.get<GetAllRealEstateListingResponse>(`${BACKEND_API_URL}/RealEstateListing/GetAll`)
  }

  getAllAvailableListing() {
    return this.http.get<GetAllRealEstateListingResponse>(`${BACKEND_API_URL}/RealEstateListing/GetAllAvailableListings`)
  }

  // getListingById(id:number) {
  //   return this.http.get<GetRealEstateDetailResponse>(`${BACKEND_API_URL}/RealEstateListing/GetById/${id}`)
  // }

  getListingById(id:number) {
    return this.http.get<GetRealEstateDetailResponse>(`${BACKEND_API_URL}/RealEstateListing/GetRealEstateListingDetailsById/${id}`)
  }
  checkDfListing(dfListingId:number, listingId:number) {
    return this.http.get<CheckDfListingResponse>(`${BACKEND_API_URL}/RealEstateListing/CheckIfDFListingIsValid/${dfListingId}/${listingId}`)
  }

  getImageListByDF(dfListingId: number) {
    return this.http.get<GetDFListingImagesResponse>(`${BACKEND_API_URL}/RealEstateListing/GetDFListingImagesBy/${dfListingId}`)
  }

  getVideoUrl(dfListingId: number) {
    return this.http.get<GetVideoUrlResponse>(`${BACKEND_API_URL}/EdgeApi/GetVideoDetails?ListingId=${dfListingId}`)
  }

  delete(id:any) {
    return this.http.get(`${BACKEND_API_URL}/api/RealEstateListing/Delete/${id}`)
  }
}
