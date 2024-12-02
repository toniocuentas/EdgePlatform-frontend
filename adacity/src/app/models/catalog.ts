export interface RealEstateListing {
    active: number;
    address: string;
    agent: string | null;
    agentID: number;
    bathrooms: string;
    bedrooms: string;
    city: string;
    createdAt: string;
    createdBy: string | null;
    createdByUser: string | null;
    datafeedListing: number;
    dfListingID: number;
    displayPrice: number;
    halfBaths: string;
    lastUpdatedAt: string;
    lastUpdatedBy: string | null;
    lastUpdatedByUser: string | null;
    listingID: number;
    luxury: number;
    marketingText: string;
    mlsNumber: string;
    notes: string;
    price: number;
    propertyPage: string;
    secondaryAgent: string | null;
    secondaryAgentID: number;
    sqft: string;
    state: string;
    waterFront: number;
    yearBuilt: string; 
    zip: string;
    id:string
}


export interface RealEstateListingResponse {
    isSuccess: boolean
    message: string
    data: RealEstateListing[]
    statusCode: number
  }