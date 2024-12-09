export interface AdTemplate {
    adTemplateID: number;
    platformID: number;
    adName: string;
    description: string;
    minAdEngineBudget: number;
    ceAdFee: number;
    requiredFields: string | null;
    optionalFields: string | null;
    requiredFieldsRules: string | null;
    optionalFieldsRules: string | null;
    ownershipAccessTypeID: number;
    createdAt: string; 
    createdBy: number;
    lastUpdatedAt: string;
    lastUpdatedBy: number;
    expectedClicks: number;
    expectedViews: number;
    expectedImpressions: number;
  }
  
  export interface TemplateResponse {
    templates: any;
    isSuccess: boolean
    message: string
    data: AdTemplate[]
    statusCode: number
  }