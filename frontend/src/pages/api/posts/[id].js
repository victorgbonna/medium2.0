import axios from "axios";

import baseURL from "@/configs/baseUrl";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const response = await axios.get(`${baseURL}/api/posts/${req.query.id}`);
    return res.status(response.status).json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    return res.status(status).json(error.response?.data || { message: "Post request failed" });
  }
}
