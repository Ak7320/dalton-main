import { dashboardService,bulkUploadService} from "../services/admin.service.js";

export const getDashboard = async (req, res) => {
  try {
    const dashboard = await dashboardService();

    return res.status(200).json({
      success: true,
      dashboard,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const bulkUploadQuestions = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an Excel or CSV file.",
      });
    }

    const result = await bulkUploadService(req.file);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};