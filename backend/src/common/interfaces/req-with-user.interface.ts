import { Request } from "express";

export interface ReqWithUser extends Request {
    user: {
        userId: string;
        role: string;
    }
}