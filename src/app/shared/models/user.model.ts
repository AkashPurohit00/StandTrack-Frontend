export interface User{
    id:number;
    name:string;
    email:string;
    role:'Admin'|'Manager'|'Employee';
    departmentId:number;
    departmentName:string;
}

export interface LoginRequest{
    email:string;
    password:string;
}

export interface LoginResponse{
    token:string;
    id:number;
    name:string;
    email:string;
    role:string;
    departmentId:number;
    departmentName:string;
}

export interface RegisterRequest{
    name:string;
    email:string;
    password:string;
    departmentId:number;
    role:number;
}