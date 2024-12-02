export interface Agent {
    agentID: number;
    userID: number;
    dataFeedAgent: number;
    dfAgentID: number;
    firstName: string;
    lastName: string;
    phoneBusiness: string;
    phoneMobile: string;
    email: string;
    altEmail: string;
    website: string;
    mlsAgentID: string;
    status: number;
    hexColor1: string | null;
    hexColor2: string | null;
    hexColor3: string | null;
    useAgentLogo: number;
    user: string | null;
  }
  

  export interface RealEstateAgentResponse {
    isSuccess: boolean
    message: string
    data: Agent[]
    statusCode: number
  }