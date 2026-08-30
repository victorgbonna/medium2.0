const mongoose = require("mongoose");
const Category = require("../../model/Category");
const Post = require("../../model/Post");

module.exports = async function (req, res, next) {
  const session = await mongoose.startSession();

  try {
    const { id: _id } = req.params;
    if (!mongoose.isValidObjectId(_id)) {
      return res.status(400).json({ status: "error", message: "Invalid post id" });
    }

    const post = await Post.findOne({ _id });

    if (!post) return res.status(404).json({ status: "error", message: "Post not found" });

    await session.withTransaction(async () => {
      await Post.deleteOne({ _id }, { session });
      await Category.findOneAndUpdate({ _id: post.category }, { $inc: { postCount: -1 } }, { session });
    });

    return res.status(200).json({ status: "success", message: "Post deleted" });
  } catch (error) {
    next(error);
  } finally {
    session.endSession();
  }
};
