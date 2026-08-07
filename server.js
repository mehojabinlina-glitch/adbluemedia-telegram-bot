const express = require("express");
const axios = require("axios");

const app = express();

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

app.get("/", (req, res) => {
  res.send("AdBlueMedia Telegram Bot Running ✅");
});

app.get("/postback", async (req, res) => {
  try {
    const {
      offer_id,
      offer_name,
      ip,
      status,
      unix,
      lead_id,
      click_id,
      country_code
    } = req.query;

    // Approved conversion
    if (status === "1") {
      const date = new Date(Number(unix) * 1000);

      const message = `🚀 NEW LEAD RECEIVED 🚀

👤 Lead Holder: Siam

🎯 Offer Name: ${offer_name || "N/A"}
🆔 Offer ID: ${offer_id || "N/A"}

🌍 Country: ${country_code || "N/A"}
🌐 IP: ${ip || "N/A"}

🔗 Click ID: ${click_id || "N/A"}
🆔 Lead ID: ${lead_id || "N/A"}

🕒 Time: ${date.toUTCString()}

✅ Status: Approved`;

      await axios.post(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          chat_id: CHAT_ID,
          text: message
        }
      );
    }

    // Reversal / chargeback
    if (status === "0") {
      console.log("Conversion reversal:", {
        offer_id,
        offer_name,
        lead_id,
        click_id
      });
    }

    res.send("OK");

  } catch (err) {
    console.error("Postback Error:", err);
    res.status(500).send("ERROR");
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
