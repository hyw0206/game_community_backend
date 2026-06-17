import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

// 비밀번호 암호화
const hashPassword = async (password: string) => {
    return bcrypt.hash(password, SALT_ROUNDS);
};

// 암호화한 값 검증
const verifyPassword = async (plainPassword: string, hashedPassword: string) => {
    return bcrypt.compare(plainPassword, hashedPassword);
};

export default {
    hashPassword,
    verifyPassword,
};
