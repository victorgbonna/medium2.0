const createPost = require("../../controllers/post/createPost");
const deletePost = require("../../controllers/post/deletePost");
const getOnePost = require("../../controllers/post/getOnePost");
const getPosts = require("../../controllers/post/getPosts");
const updatePost = require("../../controllers/post/updatePost");
const viewPost = require("../../controllers/post/viewPost");

const router = require("express").Router();

router.post("/", createPost);
router.get("/", getPosts);
router.get("/:id", getOnePost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.post("/:id/view", viewPost);

module.exports = router;
