import type { Request, Response, NextFunction } from "express";
import type { ZodTypeAny } from "zod";

type SafeParseSchema = {
  safeParse: ZodTypeAny["safeParse"];
};

export const validateBody =
  (schema: SafeParseSchema) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: result.error.issues.map((i) => {
          const path = i.path
            .filter((segment): segment is string | number => typeof segment !== "symbol")
            .join(".");

          return {
            path,
            message: i.message,
          };
        }),
      });
    }

    req.body = result.data;
    next();
  };
