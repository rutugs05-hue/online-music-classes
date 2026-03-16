import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StudentProfile {
    name: string;
    instrumentInterest: string;
    email: string;
    skillLevel: SkillLevel;
}
export interface MusicClass {
    id: string;
    title: string;
    duration: bigint;
    maxCapacity: bigint;
    dayOfWeek: DayOfWeek;
    time: string;
    description: string;
    instrumentType: string;
    skillLevel: SkillLevel;
    instructorName: string;
}
export enum DayOfWeek {
    tuesday = "tuesday",
    wednesday = "wednesday",
    saturday = "saturday",
    thursday = "thursday",
    sunday = "sunday",
    friday = "friday",
    monday = "monday"
}
export enum SkillLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createClass(classData: MusicClass): Promise<void>;
    deleteClass(classId: string): Promise<boolean>;
    enrollInClass(classId: string): Promise<void>;
    getAllClasses(): Promise<Array<MusicClass>>;
    getAllStudents(): Promise<Array<StudentProfile>>;
    getCallerUserProfile(): Promise<StudentProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getStudentEnrollments(): Promise<Array<MusicClass>>;
    getUserProfile(user: Principal): Promise<StudentProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: StudentProfile): Promise<void>;
    unenrollFromClass(classId: string): Promise<void>;
    updateClass(classData: MusicClass): Promise<void>;
}
