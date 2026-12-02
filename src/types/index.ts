export type Checkin={id:string,date:string,mood:string,severity:number,note:string};
export type Relapse={id:string,date:string,note:string};
export type AppData={habit:string,startDate:string,dailyCost:number|null,currency:string,reasons:string,checkins:Checkin[],relapses:Relapse[]};
export const DEFAULT_DATA:AppData={habit:'',startDate:new Date().toISOString(),dailyCost:null,currency:'USD',reasons:'',checkins:[],relapses:[]};