import { rateLimit } from "express-rate-limit";

export const ClaimSchoolRateLimiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 100,
    standardHeaders:"draft-8",
    legacyHeaders:false,
    message:{
        success:false,
        message:"Too many request. Please try again in 15 minutes"
    }



})