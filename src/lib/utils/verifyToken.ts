import { jwtDecode, JwtPayload } from "jwt-decode";

interface CustomJwtPayload extends JwtPayload {
    role: string;
    // add other properties like email, exp, etc., if needed
  }

export const verifyToken = (token:string): CustomJwtPayload=>{
    return jwtDecode(token)as CustomJwtPayload;
}