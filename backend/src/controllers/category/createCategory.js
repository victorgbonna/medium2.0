const Category = require("../../model/Category");

module.exports = async function (req, res, next) {
  try {
    const { name } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ status: "error", message: "Category name is required" });
    }

    const existingCategory = await Category.findOne({
      name: new RegExp(`^${String(name).trim()}$`, "i"),
    });

    if (existingCategory) {
      return res.status(409).json({ status: "error", message: "Category already exists", category: existingCategory });
    }

    const category = new Category({ name: String(name).trim(), postCount: 0 });
    await category.save();

    return res.status(200).json({ status: "success", message: "Category created", category });
  } catch (error) {
    next(error);
  }
};
