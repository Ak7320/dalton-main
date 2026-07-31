import {
  dashboardAnalytics,
  scoreTrend,
  strengthsAnalytics,
  detailedAnalytics,
  examHistory,
  performanceByExam,
} from "../services/analytics.service.js";

export const getDashboardAnalytics = async (req, res) => {
  try {
    const data = await dashboardAnalytics(req.user._id);

    res.json({
      success: true,
      dashboard:data,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch analytics",
    });
  }
};
export const getScoreTrend = async (req, res) => {
  try {
    const data = await scoreTrend(req.user._id);

    res.json({
      success: true,
      trend: data,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch score trend",
    });
  }
};

export const getStrengths = async (req, res) => {
  try {
    const data = await strengthsAnalytics(req.user._id);

    res.json({
      success: true,
      ...data,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch strengths",
    });
  }
};
export const getDetailedAnalytics = async (req, res) => {
  try {

    const data = await detailedAnalytics(req.user._id);

    res.json({
      success: true,
      analytics: data,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch analytics",
    });

  }
};
export const getExamHistory = async (req, res) => {
  try {

    const history = await examHistory(req.user._id);

    res.json({
      success: true,
      history,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch exam history",
    });

  }
};
export const getPerformanceByExam = async (req, res) => {
  try {
    const data = await performanceByExam(req.user._id);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

