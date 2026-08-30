const mongoose = require("mongoose");
const Category = require("../../model/Category");
const Post = require("../../model/Post");
const { calculateReadMins, findCategory, validatePostBody } = require("./helpers");

module.exports = async function (req, res, next) {
  const session = await mongoose.startSession();

  try {
    const errors = validatePostBody(req.body);
    if (errors.length) return res.status(400).json({ status: "error", message: errors[0], errors });

    const category = await findCategory(req.body.categoryId);
    if (!category) return res.status(404).json({ status: "error", message: "Category not found" });
    let post = new Post({
        title: req.body.title,
        description: req.body.description,
        coverPicture: req.body.coverPicture,
        tags: req.body.tags || [],
        fullContent: req.body.fullContent,
        category: category._id,
        authorName: req.body.authorName,
        viewCount: 0,
        totalReadMins: calculateReadMins(req.body.fullContent),
      });

      await post.save();
      await Category.findOneAndUpdate({ _id: category._id }, { $inc: { postCount: 1 } });

    return res.status(200).json({ status: "success", message: "Post created", post });
  } catch (error) {
    next(error);
  } finally {
    session.endSession();
  }
};
