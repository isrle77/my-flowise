const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const { ChatflowHandler } = require("flowise-components"); // המחלקה החדשה

const app = express();
app.use(bodyParser.json());

// טוענים את הפלו מקובץ JSON
const flowData = JSON.parse(
  fs.readFileSync("q&a chatbot Chatflow.json", "utf8")
);

// יוצרים מופע של ChatflowHandler
const chatflowHandler = new ChatflowHandler();

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question;
    if (!question) {
      return res.status(400).json({ error: "חסר שדה 'question' בבקשה" });
    }

    // מבצעים את השאילתה
    const result = await chatflowHandler.executeChatflow(flowData, {
      question,
    });
    res.json(result);
  } catch (error) {
    console.error("שגיאה:", error);
    res.status(500).json({ error: "שגיאה בשרת" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ השרת פועל על פורט ${PORT}`);
});
