import axios from "axios";

import baseURL from "@/configs/baseUrl";

export default async function handler(req, res) {
  if (!["GET", "POST"].includes(req.method)) {
    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const response = await axios({
      method: req.method,
      url: `${baseURL}/api/categories`,
      data: req.method === "POST" ? req.body : undefined,
    });

    return res.status(response.status).json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    return res.status(status).json(error.response?.data || { message: "Category request failed" });
  }
}
