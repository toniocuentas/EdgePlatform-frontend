import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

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
    { id: 1, label: 'Real Estate Agent', icon: '' },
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
    { id: 1, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Main Street Scott City, MO', date: '03 Jan 22 - 14 Jan 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'John Doe - 8/23/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 2, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Elm Street New York, NY', date: '15 Jan 22 - 29 Jan 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Jane Smith - 9/14/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 3, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Oak Street Springfield, IL', date: '01 Feb 22 - 12 Feb 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Alice Cooper - 7/19/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 4, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Cedar Street Houston, TX', date: '05 Mar 22 - 16 Mar 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Bob Marley - 10/05/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 5, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Pine Street Boston, MA', date: '21 Mar 22 - 02 Apr 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Tom Cruise - 9/25/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 6, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Birch Street Los Angeles, CA', date: '10 Apr 22 - 20 Apr 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Will Smith - 8/12/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 7, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Maple Street Seattle, WA', date: '05 May 22 - 18 May 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Emma Stone - 9/10/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 8, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Sycamore Street Miami, FL', date: '01 Jun 22 - 15 Jun 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Chris Pratt - 7/27/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 9, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Walnut Street Dallas, TX', date: '10 Jul 22 - 25 Jul 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Scarlett Johansson - 6/15/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 10, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Poplar Street Phoenix, AZ', date: '15 Aug 22 - 30 Aug 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Robert Downey - 8/09/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 11, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Chestnut Street Denver, CO', date: '02 Sep 22 - 12 Sep 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Chris Hemsworth - 8/01/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 12, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Ash Street Austin, TX', date: '05 Oct 22 - 15 Oct 22', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Ryan Reynolds - 9/11/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 13, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Willow Street Las Vegas, NV', date: '07 Nov 22 - 17 Nov 22', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Hugh Jackman - 10/02/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 14, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Fir Street San Francisco, CA', date: '05 Dec 22 - 15 Dec 22', status: '<span class="badge bg-success">Completed</span>', modified: 'Zoe Saldana - 10/15/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 15, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Juniper Street Orlando, FL', date: '01 Jan 23 - 11 Jan 23', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Mark Ruffalo - 11/22/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 16, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Magnolia Street Chicago, IL', date: '12 Feb 23 - 22 Feb 23', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Zendaya - 11/05/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 17, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Hickory Street Atlanta, GA', date: '01 Mar 23 - 12 Mar 23', status: '<span class="badge bg-success">Completed</span>', modified: 'Gal Gadot - 12/03/2024', isComplete: true, isActive: false, isInProgress: false },
    { id: 18, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Maple Street San Diego, CA', date: '15 Apr 23 - 25 Apr 23', status: '<span class="badge bg-warning">In Progress</span>', modified: 'Henry Cavill - 12/15/2024', isComplete: false, isActive: false, isInProgress: true },
    { id: 19, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Cherry Street Columbus, OH', date: '10 May 23 - 20 May 23', status: '<span class="badge bg-warning">Submitted</span>', modified: 'Emily Blunt - 1/01/2024', isComplete: false, isActive: true, isInProgress: false },
    { id: 20, bulkOrderId: '', platforms: '<img class="icons-small mx-1" src="icons/youtube.png" alt="youtube">', address: 'Linden Street Philadelphia, PA', date: '01 Jun 23 - 10 Jun 23', status: '<span class="badge bg-success">Completed</span>', modified: 'John Krasinski - 1/15/2024', isComplete: true, isActive: false, isInProgress: false }
  ];

  private platformSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.platform);
  public platforms$: Observable<any[]> = this.platformSubject.asObservable();
  private categoryListSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.categoriesList);
  public categoryList$: Observable<any[]> = this.categoryListSubject.asObservable();

  private adTemplateListSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.adTemplateList);
  public adTemplateListSubject$: Observable<any[]> = this.adTemplateListSubject.asObservable();

  private productSubject: BehaviorSubject<any[]> = new BehaviorSubject(this.products);
  public productSubject$: Observable<any[]> = this.productSubject.asObservable();
  constructor() {
    this.assignRandomIds();
  }
  getPlatforms(): Observable<any[]> {
    return this.platforms$;
  }

  getCategoryList(): Observable<any[]> {
    return this.categoryList$;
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

  assignRandomIds(): void {
    this.products.forEach(product => {
      product.bulkOrderId = ` ${this.generateRandomId()} | ${this.generateRandomOrderNumber()} | $50`;
    });
  }

  saveNewOrder(formdata: any) {
    const existingOrders = JSON.parse(localStorage.getItem('New Order') || '[]');
    existingOrders.push(formdata);
    localStorage.setItem('New Order', JSON.stringify(existingOrders));
  }

}

