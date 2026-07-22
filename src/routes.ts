import { Router } from "express";
export const router = Router();
router.get("/info", (_request, response) =>
  response.json({
    service: "algaguard-service-template",
    businessLogic: false,
  }),
);
