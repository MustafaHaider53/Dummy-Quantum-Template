import apiInvoker from "@/lib/apiInvoker"
import { END_POINT } from "@/lib/apiURL"

export interface addIncomePayload{
    id?:string;
    user_id?:string;
    name?:string;
    amount?:number;
    category?:string;
    property?:null;
    frequency?:string;
    is_recurring?:boolean;
}
interface addIncomeResponse{
detials:string;
income:addIncomePayload;
}
export const addIncomeService =(payload:addIncomePayload)=>{
    return apiInvoker<addIncomeResponse>(END_POINT.user.budgetingTool.income,"POST",payload)
}
export interface getIncomePayload{
    frequency:string;
}
interface getIncomeResponse{
        incomes:addIncomePayload[];
}
export const getIncomeService =(  frequency?: string )=>{
    const params = frequency ? new URLSearchParams({ frequency }).toString() : "";
    const url = params
        ? `${END_POINT.user.budgetingTool.income}?${params}`
        : END_POINT.user.budgetingTool.income;
    return apiInvoker<getIncomeResponse>(url,"GET")
}

export interface getbudgetSummaryResponse{
    total_income:number;
    total_expense:number;
    surplus:string;
    available_investable:string;
    analysis:{
        warnings:string[],
        suggestions:string[],
        summary:string;
        is_ai:string;
    };
    view_mode:string;
    is_household:boolean;
}
export const getbudgetSummaryService=( frequency?: string )=>{
    const params = frequency ? new URLSearchParams({ frequency }).toString() : "";
    const url = params
        ? `${END_POINT.user.budgetingTool.summary}?${params}`
        : END_POINT.user.budgetingTool.summary;
    return apiInvoker<getbudgetSummaryResponse>(url,"GET")
}

export interface addExpensePayload{
    id?:string
    user_id?:string;
    name?:string;
    amount?:number;
    category?:string;
    property?:null;
    frequency?:string;
    is_recurring?:boolean;
    is_debt_payment?:boolean;
    is_essential?:boolean;
    risk_level?:null
}
interface addExpenseResponse{
detail:string;
expense:addExpensePayload
}
export const addExpesneService=(payload:addExpensePayload)=>{
    return apiInvoker<addExpenseResponse>(END_POINT.user.budgetingTool.expense,"POST",payload);
}

interface getExpenseResponse{
    expenses:addExpensePayload[];
}
export const getExpenseServices =(frequency?:string)=>{
    const params = frequency ? new URLSearchParams({ frequency }).toString() : "";
    const url=params?`${END_POINT.user.budgetingTool.expense}?${params}`:END_POINT.user.budgetingTool.expense;

    return apiInvoker<getExpenseResponse>(url,"GET")
}
export interface updateIncomePayload{
id?:string;
data?:addIncomePayload
}
export const updateIncomeServices=(payload:updateIncomePayload)=>{
    const url=payload.id? `${END_POINT.user.budgetingTool.income}/${payload.id}`:`${END_POINT.user.budgetingTool.income}`
    return apiInvoker<addIncomePayload>(url,"PATCH",payload.data)
}
export interface updateExpensePayload{
    id?:string;
    data?:addExpensePayload
}
export const updateExpenseService=(payload:updateExpensePayload)=>{
    const url =payload.id? `${END_POINT.user.budgetingTool.expense}/${payload.id}`:`${END_POINT.user.budgetingTool.expense}`;
    return apiInvoker<addExpensePayload>(url,"PATCH",payload.data);
}

export const deleteIncomeService=(id:string)=>{
    const url=id?`${END_POINT.user.budgetingTool.income}/${id}`:""
    return apiInvoker<{message:string}>(url,"DELETE")
}
export const deleteExpenseService=(id:string)=>{
    const url=id?`${END_POINT.user.budgetingTool.expense}/${id}`:""
    return apiInvoker<{message:string}>(url,"DELETE")
}
interface integrateBankServiceResponse{
basiq_user_id:string;
auth_link:string;
}

export const integrateBankService=()=>{
    return apiInvoker<integrateBankServiceResponse>(END_POINT.user.budgetingTool.importFromBank,"POST")
}