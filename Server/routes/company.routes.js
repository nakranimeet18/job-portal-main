import express from "express";
import { 
  getCompanyDetailsById, 
  getCompanyDetailsByUser, 
  registerCompany, 
  updateCompany,
  getAllCompanies 
} from "../controllers/company.controllers.js";

import authUser from "../middlewares/authUser.js";
import { singleUpload } from "../middlewares/multer.js";

const companyRouter = express.Router();

// ✅ ADMIN: register company
companyRouter.post("/register", authUser, registerCompany);

// ✅ ADMIN: get only their companies
companyRouter.get("/my", authUser, getCompanyDetailsByUser);

// ✅ STUDENT: get all companies (NO auth)
companyRouter.get("/get", getAllCompanies);

// ✅ GET company by id
companyRouter.get("/get/:id", authUser, getCompanyDetailsById);

// ✅ UPDATE company
companyRouter.post("/update/:id", authUser, singleUpload, updateCompany);

export default companyRouter;