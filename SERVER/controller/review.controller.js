import { reviewMistakes } from "../services/review.service.js";

export const getReviewMistakes = async (req, res) => {
  try {

    const data = await reviewMistakes(req.user._id);

    res.json({
      success: true,
      mistakes: data,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch review data",
    });

  }
};