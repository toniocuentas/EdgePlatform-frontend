export interface RealEstateListing {
    DatafeedListing: number;
    agentName: string;
    MLSNumber: number;
    address: string;
    city: string;
    State: string;
    Zip: number;
    Bedrooms: number;
    Bathrooms: number;
    HalfBaths: number;
    price: number;
    DisplayPrice?: string;
    MarketingText: string;
    YearBuilt: number;
    SQFT: number;
    WaterFront?: boolean;
    Luxury?: boolean;
    PropertyPage: string;
    Notes: string;
    id:string
}
