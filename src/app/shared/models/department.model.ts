import { User } from "./user.model";

export interface Department{
    id:number;
    departmentName:string;
    users?:User[];
}

export interface CreateDepartmentRequest{
    departmentName:string;
}