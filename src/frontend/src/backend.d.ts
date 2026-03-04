import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Enquiry {
    customerName: string;
    serviceType: ServiceType;
    propertySize: PropertySize;
    propertyAddress: string;
    email: string;
    message: string;
    preferredDate: Time;
    timestamp: Time;
    phone: string;
}
export enum PropertySize {
    studio = "studio",
    twoBed = "twoBed",
    fourPlusBed = "fourPlusBed",
    threeBed = "threeBed",
    oneBed = "oneBed"
}
export enum ServiceType {
    windowCleaning = "windowCleaning",
    ovenCleaning = "ovenCleaning",
    moveInCleaning = "moveInCleaning",
    carpetCleaning = "carpetCleaning",
    endOfLeaseCleaning = "endOfLeaseCleaning"
}
export interface backendInterface {
    getAllEnquiries(): Promise<Array<Enquiry>>;
    submitEnquiry(customerName: string, email: string, phone: string, serviceType: ServiceType, propertyAddress: string, propertySize: PropertySize, preferredDate: Time, message: string): Promise<void>;
}
