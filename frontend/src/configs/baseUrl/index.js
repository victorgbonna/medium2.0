const baseURL =
  process.env.NODE_ENV === "production"
    ? "https://medium20-production.up.railway.app"
      // : "http://localhost:5002";
    // :"http://192.168.153.36:5002";
    : "http://localhost:5001";
    // : "http://127.0.0.1:8000";
    // :"https://football-cleansheet-data-api.onrender.com"

export default baseURL 