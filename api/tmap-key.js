
module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "GET 요청만 허용됩니다."
    });
  }

  const appKey = process.env.TMAP_APP_KEY;

  if (!appKey) {
    return res.status(500).json({
      error: "TMAP_APP_KEY 환경변수가 설정되지 않았습니다."
    });
  }

  return res.status(200).json({
    appKey
  });
};
