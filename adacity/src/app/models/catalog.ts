export interface GetAllRealEstateListingResponse {
    isSuccess: boolean
    message: string
    data: RealEstateListingModel[]
    statusCode: number
  }
  
  export interface GetRealEstateDetailResponse {
    isSuccess: boolean
    message: string
    data: RealEstateDetailModel
    statusCode: number
  }
  export interface CheckDfListingResponse {
    isSuccess: boolean
    message: string
    data: dfListingModel
    statusCode: number
  }

  export interface GetDFListingImagesResponse {
    isSuccess: boolean
    message: string
    data: DFListingImageModel
    statusCode: number
  }

  export interface DFListingImageModel {
    images: DFImageModel[]
  }
  
  export interface DFImageModel {
    imageId: number
    orderNum: number
    includeInVideo: boolean
    isSelected: boolean
    rawPath: string
    chosenOrder:any 
  }
  
  export interface GetVideoUrlResponse {
    isSuccess: boolean
    message: string
    data: {
      videoEngineURL: string|null;
    }
    statusCode: number
  }

  export interface RealEstateListingModel {
    listingID: number
    datafeedListing: number
    agentName: string
    dfListingID: number
    agentID: number
    mlsNumber: string
    address: string
    city: string
    price: number
  }
  
  export interface RealEstateDetailModel {
    listingID: number
    datafeedListing: number
    dfListingID: number
    agentID: number
    secondaryAgentID: number
    mlsNumber: string
    address: string
    city: string
    state: string
    zip: string
    subdivision: string
    mlsShortRemarks:string
    latitude: number
    longitude: number
    marketingCoordinatorEmail: string
    editorEmail: string
    mlsArea: string
    style: string
    bedrooms: string
    bathrooms: string
    halfBaths: string
    price: number
    numPrice: string
    displayPrice: number
    marketingText: string
    yearBuilt: any
    sqft: string
    active: number
    waterFront: number
    luxury: number
    propertyPage: string
    notes: string
    lastUpdatedAt: string
    createdAt: string
    lastUpdatedBy: any
    createdBy: any
    agent: any
    secondaryAgent: any
    createdByUser: any
    lastUpdatedByUser: any
  }

  export interface dfListingModel {
    imageId: number
    orderNum: number
    includeInVideo: boolean
    rawPath: string
  }