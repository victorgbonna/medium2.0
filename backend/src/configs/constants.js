// console.log({env:process.env})

module.exports = {
  mongoURI: process.env.MONGO_URI || '',
  APP_SECRET_KEY: process.env.APP_SECRET_KEY || 'keyboard',
  FRONTEND_BASE_URL:process.env.FRONTEND_BASE_URL || 'http://localhost:3000'
  // 'Bearer sk_test_a1afb90a2216f7ce7d58e51d586ae5792d86ef90'
};
