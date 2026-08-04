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
      offer,
      offer_id,
      country,
      ip,
      click,
      lead,
      unix,
      status
    } = req.query;

    if (status === "1") {

      const date = new Date(Number(unix) * 1000);

      const message = `🚀 NEW LEAD RECEIVED 🚀

👤 Lead Holder: Siam

🎯 Offer Name: ${offer}
🆔 Offer ID: ${offer_id}

🌍 Country: ${country}
🌐 IP: ${ip}

🔗 Click ID: ${click}
🆔 Lead ID: ${lead}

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

    res.send("OK");
  } catch (err) {
    console.error(err);
    res.status(500).send("ERROR");
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
