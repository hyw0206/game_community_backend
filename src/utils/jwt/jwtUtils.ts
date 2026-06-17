import jwt, { JwtPayload } from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "";

export interface DecodedToken extends JwtPayload {
    id: number;
}

// 토큰 생성
const generateToken = (userId: number) => {
    return jwt.sign({ id: userId }, SECRET_KEY, {
        expiresIn: "1d",
    });
};

// 토큰 검증
const verifyToken = (token: string) => {
    return jwt.verify(token, SECRET_KEY) as DecodedToken;
};

export default {
    generateToken,
    verifyToken,
};
