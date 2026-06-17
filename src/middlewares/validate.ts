import { ZodType } from "zod";
import { Request, Response, NextFunction } from "express";

// 전달받은 값이 schema에 맞는 지 검증
export const validate = (schema: ZodType) => {
    // middlewares 함수는 return 모양이 미리 정해짐
    return async (req: Request, res: Response, next: NextFunction) => {
        // schema에 맞는 값인지 검증
        const result = await schema.safeParseAsync(req.body);

        if (!result.success) {
            // 검증 실패 처리

            const errorMessage = result.error.issues.map(issue => ({
                field: issue.path.join("."),
                message: issue.message,
            }));

            res.status(400).json({ message: "잘못된 입력 값", errors: errorMessage });
            return;
        }
        // 검증 성공 처리
        req.body = result.data;
        next();
    };
};
