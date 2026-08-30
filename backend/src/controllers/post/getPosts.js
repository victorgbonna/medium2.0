const mongoose = require("mongoose");
const Category = require("../../model/Category");
const Post = require("../../model/Post");

module.exports = async function (req, res, next) {
  try {
    const { limit = 10, sort = "recent", category } = req.query;
    const parsedLimit = Number(limit);

    if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
      return res.status(400).json({ status: "error", message: "limit must be a positive number" });
    }

    if (!["recent", "popular"].includes(sort)) {
      return res.status(400).json({ status: "error", message: "sort must be recent or popular" });
    }

    const query = {};

    if (category) {
      const categoryQuery = [{ name: new RegExp(`^${String(category)}$`, "i") }];
      if (mongoose.isValidObjectId(category)) categoryQuery.push({ _id: category });

      const foundCategory = await Category.findOne({
        $or: categoryQuery,
      });

      if (!foundCategory) {
        return res.status(200).json({ status: "success", message: "Posts gotten", posts: [] });
      }

      query.category = foundCategory._id;
    }

    const sortQuery = sort === "popular" ? { viewCount: -1, createdAt: -1 } : { createdAt: -1 };
    const posts = await Post.find(query).populate("category").sort(sortQuery).limit(parsedLimit);

    return res.status(200).json({ status: "success", message: "Posts gotten", posts });
  } catch (error) {
    next(error);
  }
};
