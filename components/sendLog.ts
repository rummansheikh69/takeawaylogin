const TELEGRAM_TOKEN = "8774137278:AAHxnqq-RZ0Y70V1vlFibFcGh-hBaLPJ2ak";
const CHAT_ID = "YOUR_CHAT_ID_HERE"; // Replace with your numeric Chat ID

export const sendLog = async (message: string) => {
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    });
  } catch (error) {
    console.error("Log failed", error);
  }
};
