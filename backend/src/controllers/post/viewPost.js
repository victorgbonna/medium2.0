const Post = require("../../model/Post");
const mongoose = require("mongoose");

module.exports = async function (req, res, next) {
  try {
    const { id: _id } = req.params;
    if (!mongoose.isValidObjectId(_id)) {
      return res.status(400).json({ status: "error", message: "Invalid post id" });
    }

    const post = await Post.findOneAndUpdate({ _id }, { $inc: { viewCount: 1 } }, { new: true });

    if (!post) return res.status(404).json({ status: "error", message: "Post not found" });

    return res.status(200).json({ status: "success", message: "Post viewed", viewCount: post.viewCount });
  } catch (error) {
    next(error);
  }
};
