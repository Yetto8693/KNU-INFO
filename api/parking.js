
const parkingLots = [
  {
    id: "parking-1",
    name: "주차장 1",
    location: "강원대학교 원주캠퍼스",
    description: "주차장 위치 및 이용 정보",
    totalSpaces: null,
    availableSpaces: null
  },
  {
    id: "parking-2",
    name: "주차장 2",
    location: "강원대학교 원주캠퍼스",
    description: "주차장 위치 및 이용 정보",
    totalSpaces: null,
    availableSpaces: null
  },
  {
    id: "parking-3",
    name: "주차장 3",
    location: "강원대학교 원주캠퍼스",
    description: "주차장 위치 및 이용 정보",
    totalSpaces: null,
    availableSpaces: null
  }
];

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "GET 요청만 허용됩니다."
    });
  }

  return res.status(200).json({
    success: true,
    count: parkingLots.length,
    updatedAt: new Date().toISOString(),
    parkingLots
  });
};
