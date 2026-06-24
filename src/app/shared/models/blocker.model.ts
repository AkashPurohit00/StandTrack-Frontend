export interface Blocker{
    id:number;
    userId:number;
    userName:string;
    blockerText:string;
    status:'Open'|'InProgress'|'Resolved'
    raisedOn:string;
    resolvedAt?:string | null;
}

export interface CreateBlockerRequest{
    blockerText:string;
}

export interface UpdateBlockerStatusRequest{
    status:number;
}