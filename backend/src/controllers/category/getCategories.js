const Category = require("../../model/Category");

module.exports = async function (req, res, next) {
  try {
    const categories = await Category.find().sort({ name: 1 });

    return res.status(200).json({ status: "success", message: "Categories gotten", categories });
  } catch (error) {
    next(error);
  }
};
