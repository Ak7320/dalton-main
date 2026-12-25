
export const isAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (req.user.isAdmin !== true) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    next();

  } catch (error) {
    console.error("Admin authorization error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
