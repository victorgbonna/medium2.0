const mongoose = require("mongoose");
const Category = require("../../model/Category");

function stripHtml(value = "") {
  return String(value).replace(/<[^>]*>/g, " ").replace(/&[^;]+;/g, " ");
}

function calculateReadMins(fullContent) {
  const text = stripHtml(fullContent);
  const words = text.trim().split(/\s+/).filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 200));
}

function isValidCloudinaryUrl(value) {
  if (!value) return true;
  return /^https?:\/\/res\.cloudinary\.com\/.+/i.test(value);
}

function validatePostBody(body, partial = false) {
  const errors = [];
  const requiredFields = ["title", "description", "fullContent", "categoryId", "authorName"];

  requiredFields.forEach((field) => {
    if (!partial && !body[field]) errors.push(`${field} is required`);
  });

  if (body.title !== undefined && !String(body.title).trim()) errors.push("title cannot be empty");
  if (body.description !== undefined && !String(body.description).trim()) errors.push("description cannot be empty");
  if (body.fullContent !== undefined && !stripHtml(body.fullContent).trim()) errors.push("fullContent cannot be empty");
  if (body.authorName !== undefined && !String(body.authorName).trim()) errors.push("authorName cannot be empty");
  if (body.tags !== undefined && !Array.isArray(body.tags)) errors.push("tags must be an array");
  if (body.coverPicture !== undefined && !isValidCloudinaryUrl(body.coverPicture)) {
    errors.push("coverPicture must be a valid Cloudinary URL");
  }

  return errors;
}

async function findCategory(categoryId) {
  if (!categoryId) return null;
  if (!mongoose.isValidObjectId(categoryId)) return null;
  return Category.findOne({ _id: categoryId });
}

module.exports = {
  calculateReadMins,
  validatePostBody,
  findCategory,
};
