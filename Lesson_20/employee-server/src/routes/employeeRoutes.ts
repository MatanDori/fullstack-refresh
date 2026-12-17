import { Router } from "express";
import { getEmployeesController, getEmployeeByIdController, createEmployeeController,
   replaceEmployeeController, patchEmployeeController, deleteEmployeeController } from "../controllers/employeeController.js";

const router = Router();

// TODO: Define GET route for all employees 
router.get("/", getEmployeesController);

router.get("/:id", getEmployeeByIdController);

router.post("/", createEmployeeController);

router.put("/:id", replaceEmployeeController);

router.patch("/:id", patchEmployeeController);

router.delete("/:id", deleteEmployeeController);

export default router;