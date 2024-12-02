import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BACKEND_API_URL } from '@utils/constants';
import { BehaviorSubject, Observable } from 'rxjs';

export interface GetAllPlatformsResponse {
    isSuccess: boolean
    message: string
    data: PlatformModel[]
    statusCode: number
  }
  
export interface PlatformModel {
    platformID: number
    name: string
    createdAt: string
    updatedAt: string
    orderPlatforms: any[]
}

export interface GetAllEntitiesResponse {
    isSuccess: boolean
    message: string
    data: EntityModel[]
    statusCode: number
}

export interface EntityModel {
    entityID: number
    entityName: string
}
  

@Injectable({
  providedIn: 'root'
})
export class ActiveOrderService {
  platform = [
    { id: 0, name: 'Youtube' },
    // { id: 1, name: 'Instagram' },
    // { id: 2, name: 'Twitter' },
    // { id: 3, name: 'Facebook' },
    // { id: 4, name: 'LinkedIn' },
    // { id: 5, name: 'TikTok' },
    // { id: 6, name: 'Snapchat' },
    // { id: 7, name: 'Pinterest' },
    // { id: 8, name: 'Reddit' },
    // { id: 9, name: 'Twitch' },
    // { id: 10, name: 'WhatsApp' },
    // { id: 11, name: 'Telegram' },
    // { id: 12, name: 'Discord' },
    // { id: 13, name: 'Vimeo' },
    // { id: 14, name: 'WeChat' },
    // { id: 15, name: 'Tumblr' },
    // { id: 16, name: 'Flickr' },
    // { id: 17, name: 'Quora' },
    // { id: 18, name: 'MySpace' },
    // { id: 19, name: 'Meetup' }
  ];


  categoriesList = [
    { id: 0, label: 'Real Estate Listing', icon: '' },
    { id: 1, label: 'Real Estate Agent', icon: '', disabled: true },
    // { id: 2, label: 'Real State Team', icon: '' },
    // { id: 3, label: 'Broker', icon: '' },
    // { id: 4, label: 'Office', icon: '' }
  ];

  adTemplateList = [
    {
      id: 1,
      name: 'Social Media Campaign',
      icon: '',
      description: `Social Media Campaign is designed to increase brand awareness. 
                    It utilizes platforms like Facebook, Instagram, and Twitter. 
                    Campaigns include targeted ads and organic posts. 
                    Goals focus on engaging followers and driving traffic. 
                    Hashtags and creative visuals amplify reach. 
                    Content is tailored to platform-specific audiences. 
                    Tracking metrics like clicks and views is key. 
                    Regular updates ensure content stays relevant. 
                    A/B testing optimizes campaign effectiveness. 
                    Builds long-term relationships with the audience.`,
      click: 120,
      views: 1500,
      impressions: 3000,
      videoId:1,
      video:'order-main.png'
    },
    {
      id: 2,
      name: 'Video Ad Showcase',
      icon: '',
      description: `Video Ad Showcase delivers captivating video content. 
                    It highlights products through dynamic storytelling. 
                    Perfect for platforms like YouTube and TikTok. 
                    Short, engaging videos catch user attention quickly. 
                    Emphasis on product features and benefits. 
                    Uses high-quality visuals and soundtracks. 
                    Calls-to-action encourage immediate responses. 
                    Analytics help measure viewer engagement. 
                    Retargeting improves conversion rates. 
                    Builds trust and enhances brand image.`,
      click: 200,
      views: 2500,
      impressions: 5000,
      videoId:2,
      video:'order-main.png'
    },
    {
      id: 3,
      name: 'Facebook Ad Showcase',
      icon: '',
      description: `Facebook Ad Showcase targets a specific audience. 
                    Uses advanced demographic and interest filters. 
                    Ads include carousel, video, and single image formats. 
                    Optimized for mobile and desktop users. 
                    Offers real-time engagement and performance tracking. 
                    Campaigns are tailored to business objectives. 
                    Focus on increasing conversions and leads. 
                    Split testing ensures maximum ROI. 
                    Easy integration with Facebook Pixel for tracking. 
                    Strengthens brand presence on social media.`,
      click: 180,
      views: 2200,
      impressions: 4500,
      videoId:3,
      video:'no-found-video.png'
    },
  ];

  products = [
    [
      {
          "itemId": "1730207607754",
          "address": "Street 4 H-Block",
          "modified": "John Doe 11/27/2024, 8:34 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "80392",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Social Media Campaign",
                          "addId": 1,
                          "adName": "1730207607754 | Street 4 H-Block",
                          "price": 50000,
                          "date": "27 Nov 24 - 04 Dec 24",
                          "dateRange": [
                              "2024-11-27T15:32:41.746Z",
                              "2024-12-04T15:32:41.746Z"
                          ],
                          "targetURL": "1",
                          "marketingText": "test",
                          "videoId": 1,
                          "description": "Social Media Campaign is designed to increase brand awareness. \n                    It utilizes platforms like Facebook, Instagram, and Twitter. \n                    Campaigns include targeted ads and organic posts. \n                    Goals focus on engaging followers and driving traffic. \n                    Hashtags and creative visuals amplify reach. \n                    Content is tailored to platform-specific audiences. \n                    Tracking metrics like clicks and views is key. \n                    Regular updates ensure content stays relevant. \n                    A/B testing optimizes campaign effectiveness. \n                    Builds long-term relationships with the audience.",
                          "approximatedTotalClicks": 120,
                          "approximatedTotalViews": 1500,
                          "approximatedTotalImpressions": 3000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "8039",
              "Date": "27 Nov 24",
              "PaymentMethod": "Mastercard",
              "CardNumber": "5105105105105100",
              "CardHolderName": "Muqqrrab Afzal"
          }
      },
      {
          "categoryId": 0,
          "itemId": "1730207607754",
          "address": "Street 4 H-Block",
          "modified": "John Doe 11/27/2024, 8:44 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "95263",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Video Ad Showcase",
                          "addId": 2,
                          "adName": "1730207607754 | Street 4 H-Block",
                          "price": 50000,
                          "date": "27 Nov 24 - 04 Dec 24",
                          "dateRange": [
                              "2024-11-27T15:41:57.744Z",
                              "2024-12-04T15:41:57.744Z"
                          ],
                          "targetURL": "http.google.com",
                          "marketingText": "test",
                          "videoId": 2,
                          "description": "Video Ad Showcase delivers captivating video content. \n                    It highlights products through dynamic storytelling. \n                    Perfect for platforms like YouTube and TikTok. \n                    Short, engaging videos catch user attention quickly. \n                    Emphasis on product features and benefits. \n                    Uses high-quality visuals and soundtracks. \n                    Calls-to-action encourage immediate responses. \n                    Analytics help measure viewer engagement. \n                    Retargeting improves conversion rates. \n                    Builds trust and enhances brand image.",
                          "approximatedTotalClicks": 200,
                          "approximatedTotalViews": 2500,
                          "approximatedTotalImpressions": 5000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "9526",
              "Date": "27 Nov 24",
              "PaymentMethod": "Mastercard",
              "CardNumber": "5105105105105100",
              "CardHolderName": "Muqqrrab Afzal"
          }
      },
      {
          "categoryId": 0,
          "itemId": "1730207607754",
          "address": "Street 4 H-Block",
          "modified": "John Doe 11/27/2024, 8:51 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "89534",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Social Media Campaign",
                          "addId": 1,
                          "adName": "1730207607754 | Street 4 H-Block",
                          "price": 300,
                          "date": "27 Nov 24 - 04 Dec 24",
                          "dateRange": [
                              "2024-11-27T15:50:36.328Z",
                              "2024-12-04T15:50:36.328Z"
                          ],
                          "targetURL": "http.google.com",
                          "marketingText": "test",
                          "videoId": 1,
                          "description": "Social Media Campaign is designed to increase brand awareness. \n                    It utilizes platforms like Facebook, Instagram, and Twitter. \n                    Campaigns include targeted ads and organic posts. \n                    Goals focus on engaging followers and driving traffic. \n                    Hashtags and creative visuals amplify reach. \n                    Content is tailored to platform-specific audiences. \n                    Tracking metrics like clicks and views is key. \n                    Regular updates ensure content stays relevant. \n                    A/B testing optimizes campaign effectiveness. \n                    Builds long-term relationships with the audience.",
                          "approximatedTotalClicks": 120,
                          "approximatedTotalViews": 1500,
                          "approximatedTotalImpressions": 3000
                      },
                      {
                          "label": "Video Ad Showcase",
                          "addId": 2,
                          "adName": "1730207607754 | Street 4 H-Block",
                          "price": 50000,
                          "date": "27 Nov 24 - 04 Dec 24",
                          "dateRange": [
                              "2024-11-27T15:50:36.328Z",
                              "2024-12-04T15:50:36.328Z"
                          ],
                          "targetURL": "1",
                          "marketingText": "test",
                          "videoId": 2,
                          "description": "Video Ad Showcase delivers captivating video content. \n                    It highlights products through dynamic storytelling. \n                    Perfect for platforms like YouTube and TikTok. \n                    Short, engaging videos catch user attention quickly. \n                    Emphasis on product features and benefits. \n                    Uses high-quality visuals and soundtracks. \n                    Calls-to-action encourage immediate responses. \n                    Analytics help measure viewer engagement. \n                    Retargeting improves conversion rates. \n                    Builds trust and enhances brand image.",
                          "approximatedTotalClicks": 200,
                          "approximatedTotalViews": 2500,
                          "approximatedTotalImpressions": 5000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "8953",
              "Date": "27 Nov 24",
              "PaymentMethod": "JCB",
              "CardNumber": "3566002020360505",
              "CardHolderName": "Usman"
          }
      },
      {
          "itemId": "1730207607754",
          "address": "Street 4 H-Block",
          "modified": "John Doe 11/27/2024, 9:22 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "76875",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Social Media Campaign",
                          "addId": 1,
                          "adName": "1730207607754 | Street 4 H-Block",
                          "price": "300",
                          "date": "5 Dec 2024 - 7 Dec 2024",
                          "dateRange": [
                              "2024-12-04T19:00:00.000Z",
                              "2024-12-06T19:00:00.000Z"
                          ],
                          "targetURL": "1",
                          "marketingText": "test",
                          "videoId": 1,
                          "description": "Social Media Campaign is designed to increase brand awareness. \n                    It utilizes platforms like Facebook, Instagram, and Twitter. \n                    Campaigns include targeted ads and organic posts. \n                    Goals focus on engaging followers and driving traffic. \n                    Hashtags and creative visuals amplify reach. \n                    Content is tailored to platform-specific audiences. \n                    Tracking metrics like clicks and views is key. \n                    Regular updates ensure content stays relevant. \n                    A/B testing optimizes campaign effectiveness. \n                    Builds long-term relationships with the audience.",
                          "approximatedTotalClicks": 120,
                          "approximatedTotalViews": 1500,
                          "approximatedTotalImpressions": 3000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "8039",
              "Date": "27 Nov 24",
              "PaymentMethod": "Mastercard",
              "CardNumber": "5105105105105100",
              "CardHolderName": "Muqqrrab Afzal"
          }
      },
      {
          "itemId": "1732796592012",
          "address": "test home city",
          "modified": "John Doe 11/28/2024, 7:37 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "39645",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Social Media Campaign",
                          "addId": 1,
                          "adName": "1732803763601 | pak",
                          "price": 3000,
                          "date": "28 Nov 24 - 05 Dec 24",
                          "dateRange": [
                              "2024-11-28T14:30:57.675Z",
                              "2024-12-05T14:30:57.675Z"
                          ],
                          "targetURL": "1234",
                          "marketingText": "43",
                          "videoId": 1,
                          "description": "Social Media Campaign is designed to increase brand awareness. \n                    It utilizes platforms like Facebook, Instagram, and Twitter. \n                    Campaigns include targeted ads and organic posts. \n                    Goals focus on engaging followers and driving traffic. \n                    Hashtags and creative visuals amplify reach. \n                    Content is tailored to platform-specific audiences. \n                    Tracking metrics like clicks and views is key. \n                    Regular updates ensure content stays relevant. \n                    A/B testing optimizes campaign effectiveness. \n                    Builds long-term relationships with the audience.",
                          "approximatedTotalClicks": 120,
                          "approximatedTotalViews": 1500,
                          "approximatedTotalImpressions": 3000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "3964",
              "Date": "28 Nov 24",
              "PaymentMethod": "Mastercard",
              "CardNumber": "5105105105105100",
              "CardHolderName": "Muqqrrab Afzal"
          }
      },
      {
          "itemId": "1732804737396",
          "address": "USA CITY",
          "modified": "John Doe 11/28/2024, 7:39 PM",
           "isInProgress":true,
          "isActive": true,
          "isCompleted":true,
          "orderId": "45616",
          "status": "<span class=\"badge bg-success\">Completed</span>",
          "platform": [
              {
                  "platformId": 0,
                  "platforms": "<img class=\"icons-small mx-1\" src=\"icons/youtube.png\" alt=\"youtube\">",
                  "platformName": "Youtube",
                  "addList": [
                      {
                          "label": "Social Media Campaign",
                          "addId": 1,
                          "adName": "1732804737396 | USA CITY",
                          "price": 300,
                          "date": "28 Nov 24 - 05 Dec 24",
                          "dateRange": [
                              "2024-11-28T14:38:57.428Z",
                              "2024-12-05T14:38:57.428Z"
                          ],
                          "targetURL": "testt",
                          "marketingText": "test copy",
                          "videoId": 1,
                          "description": "Social Media Campaign is designed to increase brand awareness. \n                    It utilizes platforms like Facebook, Instagram, and Twitter. \n                    Campaigns include targeted ads and organic posts. \n                    Goals focus on engaging followers and driving traffic. \n                    Hashtags and creative visuals amplify reach. \n                    Content is tailored to platform-specific audiences. \n                    Tracking metrics like clicks and views is key. \n                    Regular updates ensure content stays relevant. \n                    A/B testing optimizes campaign effectiveness. \n                    Builds long-term relationships with the audience.",
                          "approximatedTotalClicks": 120,
                          "approximatedTotalViews": 1500,
                          "approximatedTotalImpressions": 3000
                      }
                  ]
              }
          ],
          "orderPayment": {
              "OrderId": "4561",
              "Date": "28 Nov 24",
              "PaymentMethod": "Mastercard",
              "CardNumber": "5105105105105100",
              "CardHolderName": "Muqqrrab Afzal"
          }
      }
  ]
  ];

  private http = inject(HttpClient)

  private platformSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.platform);
  public platforms$: Observable<any[]> = this.platformSubject.asObservable();
  private categoryListSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.categoriesList);
  public categoryList$: Observable<any[]> = this.categoryListSubject.asObservable();

  private adTemplateListSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.adTemplateList);
  public adTemplateListSubject$: Observable<any[]> = this.adTemplateListSubject.asObservable();

  private productSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.products);
  public productSubject$: Observable<any[]> = this.productSubject.asObservable();
  constructor() {
    // this.assignRandomIds();
  }

  getPlatforms() {
    return this.http.get<GetAllPlatformsResponse>(`${BACKEND_API_URL}/Platform/GetAll`);
  }

  getCategoryList() {
    return this.http.get<GetAllEntitiesResponse>(`${BACKEND_API_URL}/Entities/GetAll`);
  }

  getAdTemplate(): Observable<any[]> {
    return this.adTemplateListSubject$;
  }

  getProduct(): Observable<any[]> {
    return this.productSubject$;
  }


  generateRandomId(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  generateRandomOrderNumber(): string {
    return Math.floor(10 + Math.random() * 90).toString();
  }

  // assignRandomIds(): void {
  //   this.products.forEach(product => {
  //     product.bulkOrderId = ` ${this.generateRandomId()} | ${this.generateRandomOrderNumber()} | $50`;
  //   });
  // }

  saveNewOrder(formdata: any) {
    const existingOrders = JSON.parse(localStorage.getItem('New Order') || '[]');
    existingOrders.push(formdata);
    localStorage.setItem('New Order', JSON.stringify(existingOrders));
  }

}

