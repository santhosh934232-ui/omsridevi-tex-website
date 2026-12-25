export default function handler(req, res) {
  res.status(200).json({
    shop: "OMSRIDEVI TEX",
    totalDesigns: 29,
    categories: ["Colour Sets", "Printed Shirts"],
    pricesDisplayed: false,
    whatsapp: "919543736162"
  });
}
