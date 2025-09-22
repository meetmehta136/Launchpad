import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { 
    getAdminJobs, 
    getAllJobs, 
    getJobById, 
    postJob,
    generateJobDescription,
    searchJobs,
    getSavedJobs,
    saveJob,
    unsaveJob,
    getJobRecommendations,
    getPlacementPrediction
} from "../controllers/job.controller.js";

const router = express.Router();

// Existing routes
router.route("/post").post(isAuthenticated, postJob);
router.route("/get").get(isAuthenticated, getAllJobs);
router.route("/getadminjobs").get(isAuthenticated, getAdminJobs);
router.route("/get/:id").get(isAuthenticated, getJobById);

// New enhanced routes
router.route("/generate-description").post(isAuthenticated, generateJobDescription);
router.route("/search").get(searchJobs);
router.route("/saved").get(isAuthenticated, getSavedJobs);
router.route("/save/:jobId").post(isAuthenticated, saveJob);
router.route("/unsave/:jobId").delete(isAuthenticated, unsaveJob);
router.route("/recommendations").get(isAuthenticated, getJobRecommendations);
router.route("/predict-placement").post(isAuthenticated, getPlacementPrediction);

export default router;

