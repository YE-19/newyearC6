// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  recipientName?: string; // Name of the person receiving the gift
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  recipientName: "Nouran",
  senderName: "",                                // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `كل سنة وانتي طيبة يا نور عيوني،
ويارب تبقى سنة سعيدة عليك، وسنة جديدة لنا مع بعض يا حبيبتي.
إن شاء الله أشوفك أحسن دكتورة وتحققي كل اللي انتي عايزاه.
ربنا يخليكي ليا دايمًا ويجمعنا مع بعض دايمًا،
وميحرمنيش منك، وأنا دايمًا معاكي وجنبك وبحبك يا نوري 🤍`,
};

export { defaultGift };
export default defaultGift;