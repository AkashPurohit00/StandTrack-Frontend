export interface StandUp{
    id:number;
    userId:number;
    userName:string;
    didYesterday:string;
    doingToday:string;
    loggedAt:string;
}

export interface CreateStandUpRequest{
    didYesterday:string;
    doingToday:string;
    blocker?:string;
}