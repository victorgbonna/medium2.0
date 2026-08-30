const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const PostSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    coverPicture: {
      type: String,
      trim: true,
    },
    tags: {
      type: Array,
      default: [],
    },
    fullContent: {
      type: String,
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "category",
      required: true,
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    authorName: {
      type: String,
      required: true,
      trim: true,
    },
    totalReadMins: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.model("post", PostSchema);

module.exports = Post;
