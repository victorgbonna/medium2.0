const mongoose = require("mongoose");
const Category = require("../../model/Category");
const Post = require("../../model/Post");
const { calculateReadMins, findCategory, validatePostBody } = require("./helpers");

module.exports = async function (req, res, next) {
  const session = await mongoose.startSession();

  try {
    const { id: _id } = req.params;
    if (!mongoose.isValidObjectId(_id)) {
      return res.status(400).json({ status: "error", message: "Invalid post id" });
    }

    const errors = validatePostBody(req.body, true);
    if (errors.length) return res.status(400).json({ status: "error", message: errors[0], errors });

    const post = await Post.findOne({ _id });
    if (!post) return res.status(404).json({ status: "error", message: "Post not found" });

    let newCategory = null;
    if (req.body.categoryId) {
      newCategory = await findCategory(req.body.categoryId);
      if (!newCategory) return res.status(404).json({ status: "error", message: "Category not found" });
    }

    const oldCategoryId = String(post.category);
    const newCategoryId = newCategory ? String(newCategory._id) : oldCategoryId;
    const categoryChanged = oldCategoryId !== newCategoryId;

    await session.withTransaction(async () => {
      if (req.body.title !== undefined) post.title = req.body.title;
      if (req.body.description !== undefined) post.description = req.body.description;
      if (req.body.coverPicture !== undefined) post.coverPicture = req.body.coverPicture;
      if (req.body.tags !== undefined) post.tags = req.body.tags;
      if (req.body.fullContent !== undefined) {
        post.fullContent = req.body.fullContent;
        post.totalReadMins = calculateReadMins(req.body.fullContent);
      }
      if (req.body.authorName !== undefined) post.authorName = req.body.authorName;
      if (newCategory) post.category = newCategory._id;

      await post.save({ session });

      if (categoryChanged) {
        await Category.findOneAndUpdate({ _id: oldCategoryId }, { $inc: { postCount: -1 } }, { session });
        await Category.findOneAndUpdate({ _id: newCategoryId }, { $inc: { postCount: 1 } }, { session });
      }
    });

    const updatedPost = await Post.findOne({ _id }).populate("category");

    return res.status(200).json({ status: "success", message: "Post updated", post: updatedPost });
  } catch (error) {
    next(error);
  } finally {
    session.endSession();
  }
};
