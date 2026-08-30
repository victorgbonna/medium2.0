const createCategory = require("../../controllers/category/createCategory");
const getCategories = require("../../controllers/category/getCategories");

const router = require("express").Router();

router.get("/", getCategories);
router.post("/", createCategory);

module.exports = router;
