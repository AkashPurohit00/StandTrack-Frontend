export interface AdminDashBoard{
    totalDepartments:number;
    totalEmployees :number;
    totalManagers:number;
    totalActiveBlockers:number;
}

export interface ManagerDashBoard{
   todaySubmissionCount: number;
  pendingSubmissionCount: number;
  openBlockerCount: number;
  inProgressBlockersCount: number;
  resolvedBlockersCount: number;
}

export interface EmployeeDashboardDTO{
    hasSubmittedToday:boolean;
    totalStandupsSubmitted:number;
    openBlockers:number;
    resolvedBlockers:number;
}