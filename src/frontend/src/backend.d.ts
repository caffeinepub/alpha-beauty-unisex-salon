import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInquiry {
    name: string;
    message: string;
    phoneNumber: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<ContactInquiry>>;
    submitInquiry(name: string, phoneNumber: string, message: string): Promise<void>;
}
