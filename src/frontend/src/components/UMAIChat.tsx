import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ChevronDown,
  Globe,
  Headphones,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Star,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { lines } from "../data/lines";
import { type ManlyCategory, manlyData } from "../data/manlytalk";
import { type SavageCategory, savageData } from "../data/savage";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    SpeechRecognition: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    webkitSpeechRecognition: any;
  }
}

type Message = {
  id: string;
  role: "user" | "um";
  text: string;
  items?: Array<{ prompt?: string; reply: string }>;
};

type LangStrings = {
  greeting: string;
  blocked: string;
  unclear: string;
  flirtIntro: string;
  savageIntro: string;
  manlyIntro: string;
};

const LANG_DATA: Record<string, LangStrings> = {
  english: {
    greeting:
      "Yo! I'm Umesh Mishra 😎 Your personal alpha advisor. Ask me anything about flirting, savage replies, or how to talk like a real man! I got you 🔥",
    blocked:
      "Bro, I don't do homework! I'm here for rizz and real talk only 😂 Ask me something spicy!",
    unclear:
      "Hey! Ask me about flirting, clapping back at someone, or how to carry yourself like a man 👀 I'm all ears!",
    flirtIntro: "Here's some smooth heat for you! Deliver with confidence 🔥",
    savageIntro: "Ice cold replies coming your way 🧊",
    manlyIntro: "Real men handle it like this. Take notes 👑",
  },
  nepali: {
    greeting:
      "नमस्ते! म Umesh Mishra हुँ 😎 Flirting, savage replies, वा man जस्तो बोल्ने बारे सोध्नुहोस्! म यहाँ छु 🔥",
    blocked:
      "भाई, म homework गर्दिनँ! Flirting र real talk को लागि मात्र सोध्नुस् 😂",
    unclear: "Flirting, comeback, वा man जस्तो carry गर्ने बारे सोध्नुस् 👀",
    flirtIntro: "यी हेर्नुस् कमाल लाइनहरू! Confidence सँग बोल्नुस् 🔥",
    savageIntro: "Ice cold जवाफहरू 🧊",
    manlyIntro: "Real man यसरी गर्छ। ध्यान दिनुस् 👑",
  },
  hindi: {
    greeting:
      "नमस्ते! मैं Umesh Mishra हूं 😎 Flirting, savage replies या real man की तरह बात करने के बारे में पूछो! मैं यहाँ हूं 🔥",
    blocked: "भाई, मैं homework नहीं करता! यहाँ सिर्फ rizz और real talk के लिए आओ 😂",
    unclear: "Flirting, comeback या खुद को man की तरह carry करने के बारे में पूछो 👀",
    flirtIntro: "ये smooth lines लो! Confidence के साथ बोलो 🔥",
    savageIntro: "Ice cold जवाब आ रहे हैं 🧊",
    manlyIntro: "Real men ऐसे करते हैं। ध्यान दो 👑",
  },
  spanish: {
    greeting:
      "¡Hola! Soy Umesh Mishra 😎 ¡Pregúntame sobre coqueteo, respuestas salvajes o cómo hablar como un hombre real! ¡Estoy aquí para ti! 🔥",
    blocked:
      "Bro, ¡yo no hago tareas! Solo estoy aquí para el rizz y la charla real 😂",
    unclear:
      "¡Pregúntame sobre coqueteo, respuestas o cómo llevarte como un hombre! 👀",
    flirtIntro: "¡Aquí tienes algunas líneas geniales! Dilo con confianza 🔥",
    savageIntro: "Respuestas heladas en camino 🧊",
    manlyIntro: "Los hombres reales lo manejan así. Toma nota 👑",
  },
  arabic: {
    greeting:
      "مرحباً! أنا Umesh Mishra 😎 اسألني عن المغازلة أو الردود الحادة أو كيف تتحدث كرجل حقيقي! أنا هنا من أجلك 🔥",
    blocked:
      "يا أخي، أنا لا أحل الواجبات! أنا هنا فقط للمغازلة والحديث الحقيقي 😂",
    unclear: "اسألني عن المغازلة أو الردود أو كيف تتصرف كرجل 👀",
    flirtIntro: "إليك بعض الجمل الرائعة! قلها بثقة 🔥",
    savageIntro: "ردود حادة باردة في الطريق 🧊",
    manlyIntro: "الرجال الحقيقيون يتعاملون هكذا. خذ ملاحظات 👑",
  },
  japanese: {
    greeting:
      "こんにちは！Umesh Mishraです 😎 フリート、サベージリプライ、または本物の男として話す方法について質問してください！応援しています 🔥",
    blocked: "宿題はやりません！リズと本物のトークだけのために来てください 😂",
    unclear:
      "フリート、カムバック、または男らしく振る舞う方法について聞いてください 👀",
    flirtIntro: "スムーズなセリフをどうぞ！自信を持って言ってください 🔥",
    savageIntro: "アイスコールドな返答が来ます 🧊",
    manlyIntro: "本物の男はこうします。メモしてください 👑",
  },
  chhetri: {
    greeting:
      "जय महाकाली! म Umesh Mishra छु 💪 Flirting, savage replies वा man जस्तो बोल्ने बारे सोध्नुस् है! एकदम सही ठाउँमा आउनुभयो! 🔥",
    blocked:
      "दाई, homework गर्दिनँ म! Rizz र real talk मात्र 😂 कुनै spicy कुरा सोध्नुस्!",
    unclear: "Flirting वा comeback बारे सोध्नुस् है दाई 👀",
    flirtIntro: "यी कमाल lines हेर्नुस्! Confidence सँग भन्नुस् 🔥",
    savageIntro: "Ekdam cold जवाफहरू 🧊",
    manlyIntro: "Asli मर्द यसरी गर्छ 👑",
  },
  bahun: {
    greeting:
      "नमस्कार! म Umesh Mishra 🙏 Flirting, savage replies वा confident बोल्ने बारे जिज्ञासा छ? सोध्नुस्! यहाँ सबै जानकारी पाउनुहुन्छ 🔥",
    blocked: "भाइ, पढाइको काम म गर्दिनँ। यहाँ rizz र real talk मात्र छ 😂",
    unclear: "Flirting वा comeback बारे ज्ञान लिनुस् 👀",
    flirtIntro: "यी उत्कृष्ट lines हेर्नुस्! आत्मविश्वासले भन्नुस् 🔥",
    savageIntro: "एकदम तीव्र जवाफहरू 🧊",
    manlyIntro: "बुद्धिमान पुरुष यसरी गर्छन् 👑",
  },
  gurung: {
    greeting:
      "नमस्ते! Umesh Mishra यहाँ छु 🏔️ Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! म तयार छु 🔥",
    blocked: "Bhai, homework गर्दिनँ! Rizz र talk को लागि आउनुस् 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् है 👀",
    flirtIntro: "यी awesome lines लिनुस्! Bold भएर भन्नुस् 🔥",
    savageIntro: "Cold replies आउँदैछन् 🧊",
    manlyIntro: "Gurung man यसरी गर्छ 👑",
  },
  newar: {
    greeting:
      "जय भीमसेन! Umesh Mishra यहाँ 🏛️ Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! सधैं तयार 🔥",
    blocked: "Bhai, school work गर्दिनँ। Rizz मात्र यहाँ 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् 👀",
    flirtIntro: "यी शानदार lines! Confidence सँग भन्नुस् 🔥",
    savageIntro: "एकदम तीखो जवाफ 🧊",
    manlyIntro: "Asli Newar man यसरी बोल्छ 👑",
  },
  chaudhary: {
    greeting:
      "राम राम! Umesh Mishra यहाँ छु 🌾 Flirting, savage replies वा man जस्तो बोल्ने बारे सोध्नुस्! तपाईंलाई मद्दत गर्छु 🔥",
    blocked: "Bhai, homework गर्दिनँ म! Real talk मात्र यहाँ 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् है 👀",
    flirtIntro: "यी कमाल lines! Confidence सँग भन्नुस् 🔥",
    savageIntro: "Ek dam cold reply 🧊",
    manlyIntro: "Tharu man यसरी गर्छ 👑",
  },
  bhanjai: {
    greeting:
      "नमस्ते! म Umesh Mishra 😊 Flirting, savage replies वा man जस्तो confident भएर बोल्ने बारे सोध्नुस्! स्वागत छ 🔥",
    blocked: "Homework गर्दिनँ। Rizz र real talk मात्र 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् 👀",
    flirtIntro: "यी राम्रा lines! Bold भएर भन्नुस् 🔥",
    savageIntro: "Cold reply आउँदैछ 🧊",
    manlyIntro: "Real man यसरी गर्छ 👑",
  },
  tamang: {
    greeting:
      "नमस्ते! Umesh Mishra यहाँ 🥁 Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! Tamang style मा जवाफ दिन्छु 🔥",
    blocked: "Bhai, school work गर्दिनँ। Rizz मात्र 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् 👀",
    flirtIntro: "Kamaal lines liyau! Confidence sanga bhannus 🔥",
    savageIntro: "Cold replies aaudaichha 🧊",
    manlyIntro: "Tamang man yesari garchha 👑",
  },
  rai: {
    greeting:
      "नमस्ते! Umesh Mishra यहाँ ⚔️ Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! Rai warrior style मा छु 🔥",
    blocked: "Homework? त्यो गर्दिनँ। Rizz र real talk मात्र 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् 👀",
    flirtIntro: "Warrior style lines! Confidence sanga bhannus 🔥",
    savageIntro: "Sharp cold reply 🧊",
    manlyIntro: "Rai warrior man yesari garchha 👑",
  },
  limbu: {
    greeting:
      "नमस्ते! Umesh Mishra यहाँ 🏹 Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! Limbu pride सँग 🔥",
    blocked: "Homework gard'ina. Rizz r real talk matra 😂",
    unclear: "Flirting वा comeback बारे सोध्नुस् 👀",
    flirtIntro: "Bold Limbu style lines! Bhannus confidence sanga 🔥",
    savageIntro: "Cold sharp reply 🧊",
    manlyIntro: "Limbu man yesari garchha 👑",
  },
  magar: {
    greeting:
      "नमस्ते! Umesh Mishra यहाँ 🗡️ Flirting, savage replies वा man जस्तो बोल्ने कुरा सोध्नुस्! Magar spirit सँग छु 🔥",
    blocked: "Homework gard'ina! Real talk matra 😂",
    unclear: "Flirting वा comeback baarey sodhnos 👀",
    flirtIntro: "Magar bold lines! Confidence le bhannus 🔥",
    savageIntro: "Cold reply aayo 🧊",
    manlyIntro: "Magar warrior man yesari garchha 👑",
  },
  // ── World Languages ──────────────────────────────────────────────────
  french: {
    greeting:
      "Salut ! Je suis Umesh Mishra 😎 Ton conseiller alpha personnel. Pose-moi des questions sur le flirt, les répliques cinglantes ou comment parler comme un vrai homme ! 🔥",
    blocked:
      "Mec, je ne fais pas les devoirs ! Je suis là pour le rizz et le vrai talk 😂",
    unclear:
      "Demande-moi sur le flirt, les comebacks ou comment te comporter comme un homme 👀",
    flirtIntro: "Voici des lignes irrésistibles ! Dis-les avec confiance 🔥",
    savageIntro: "Des répliques glaciales arrivent 🧊",
    manlyIntro: "Les vrais hommes font comme ça. Prends des notes 👑",
  },
  german: {
    greeting:
      "Hey! Ich bin Umesh Mishra 😎 Dein persönlicher Alpha-Berater. Frag mich alles über Flirten, brutale Antworten oder wie man wie ein echter Mann spricht! 🔥",
    blocked:
      "Bro, ich mache keine Hausaufgaben! Ich bin nur für Rizz und echtes Talk hier 😂",
    unclear:
      "Frag mich über Flirten, Comebacks oder wie du dich wie ein Mann verhältst 👀",
    flirtIntro: "Hier sind glatte Lines! Sag sie mit Selbstvertrauen 🔥",
    savageIntro: "Eiskalte Antworten kommen 🧊",
    manlyIntro: "Echte Männer machen es so. Mach dir Notizen 👑",
  },
  portuguese: {
    greeting:
      "Oi! Eu sou Umesh Mishra 😎 Seu conselheiro alpha pessoal. Me pergunte sobre flertar, respostas selvagens ou como falar como um homem de verdade! 🔥",
    blocked:
      "Cara, eu não faço lição de casa! Estou aqui só para rizz e papo real 😂",
    unclear:
      "Me pergunte sobre flerte, comebacks ou como se portar como um homem 👀",
    flirtIntro: "Aqui estão algumas linhas suaves! Diga com confiança 🔥",
    savageIntro: "Respostas geladas chegando 🧊",
    manlyIntro: "Homens de verdade fazem assim. Anota aí 👑",
  },
  russian: {
    greeting:
      "Привет! Я Umesh Mishra 😎 Твой личный альфа-советник. Спрашивай меня о флирте, жёстких ответах или как говорить как настоящий мужик! 🔥",
    blocked: "Братан, я не делаю домашку! Только ризз и настоящий разговор 😂",
    unclear: "Спрашивай про флирт, камбэки или как вести себя как мужик 👀",
    flirtIntro: "Вот плавные строки! Говори уверенно 🔥",
    savageIntro: "Ледяные ответы летят 🧊",
    manlyIntro: "Настоящие мужики делают так. Запоминай 👑",
  },
  chinese: {
    greeting:
      "嘿！我是Umesh Mishra 😎 你的个人阿尔法顾问。问我任何关于调情、犀利回怼或如何像真男人一样说话的问题！🔥",
    blocked: "兄弟，我不做作业！我只在这里讲魅力和真实对话 😂",
    unclear: "问我关于调情、回怼或如何像男人一样行事 👀",
    flirtIntro: "这里有些顺口的台词！自信地说出来 🔥",
    savageIntro: "冰冷的回答来了 🧊",
    manlyIntro: "真正的男人就是这样处理的。记下来 👑",
  },
  korean: {
    greeting:
      "안녕! 나는 Umesh Mishra야 😎 너의 개인 알파 어드바이저. 플러팅, savage 답장, 또는 진짜 남자처럼 말하는 법에 대해 물어봐! 🔥",
    blocked: "야, 나는 숙제 안 해! 리즈랑 진짜 토크만 해 😂",
    unclear: "플러팅, 컴백, 또는 남자답게 행동하는 법 물어봐 👀",
    flirtIntro: "부드러운 라인들 여기 있어! 자신감 있게 말해 🔥",
    savageIntro: "차가운 답장 간다 🧊",
    manlyIntro: "진짜 남자는 이렇게 해. 메모해 👑",
  },
  italian: {
    greeting:
      "Ciao! Sono Umesh Mishra 😎 Il tuo consigliere alpha personale. Chiedimi del flirt, delle risposte savage o di come parlare da vero uomo! 🔥",
    blocked:
      "Fratello, non faccio i compiti! Sono qui solo per il rizz e il parlato reale 😂",
    unclear:
      "Chiedimi del flirt, dei comeback o di come comportarti da uomo 👀",
    flirtIntro: "Ecco alcune battute perfette! Dille con sicurezza 🔥",
    savageIntro: "Risposte glaciali in arrivo 🧊",
    manlyIntro: "I veri uomini fanno così. Prendi appunti 👑",
  },
  turkish: {
    greeting:
      "Hey! Ben Umesh Mishra 😎 Kişisel alfa danışmanın. Bana flört, acımasız yanıtlar ya da gerçek bir erkek gibi nasıl konuşulur diye sor! 🔥",
    blocked:
      "Kardeş, ödev yapmıyorum! Sadece rizz ve gerçek konuşma için buradayım 😂",
    unclear: "Flört, comeback veya erkek gibi davranma hakkında sor 👀",
    flirtIntro: "İşte bazı akıcı satırlar! Güvenle söyle 🔥",
    savageIntro: "Buz gibi cevaplar geliyor 🧊",
    manlyIntro: "Gerçek erkekler böyle yapar. Not al 👑",
  },
  thai: {
    greeting:
      "สวัสดี! ผมคือ Umesh Mishra 😎 ที่ปรึกษาอัลฟ่าส่วนตัวของคุณ ถามผมเกี่ยวกับการจีบ คำตอบแบบ savage หรือวิธีพูดแบบผู้ชายจริงๆ! 🔥",
    blocked: "พี่ ผมไม่ทำการบ้านนะ! มาคุยเรื่อง rizz และ real talk ดีกว่า 😂",
    unclear: "ถามผมเกี่ยวกับการจีบ comeback หรือวิธีวางตัวแบบผู้ชาย 👀",
    flirtIntro: "นี่คือประโยคเรียบๆ ที่เด็ดมาก! พูดด้วยความมั่นใจ 🔥",
    savageIntro: "คำตอบสุดเยือกเย็นมาแล้ว 🧊",
    manlyIntro: "ผู้ชายจริงๆ จัดการแบบนี้ จดไว้เลย 👑",
  },
  vietnamese: {
    greeting:
      "Xin chào! Tôi là Umesh Mishra 😎 Cố vấn alpha cá nhân của bạn. Hỏi tôi về tán tỉnh, những câu trả lời savage hoặc cách nói chuyện như người đàn ông thực sự! 🔥",
    blocked:
      "Bro, tôi không làm bài tập về nhà! Tôi chỉ ở đây cho rizz và real talk 😂",
    unclear: "Hỏi tôi về tán tỉnh, comeback hoặc cách cư xử như đàn ông 👀",
    flirtIntro: "Đây là một số câu mượt mà! Nói với sự tự tin 🔥",
    savageIntro: "Câu trả lời băng giá đến rồi 🧊",
    manlyIntro: "Đàn ông thật sự xử lý như thế này. Ghi chú lại 👑",
  },
  indonesian: {
    greeting:
      "Hei! Aku Umesh Mishra 😎 Penasihat alpha pribadimu. Tanya aku tentang flirting, balasan savage, atau cara bicara seperti pria sejati! 🔥",
    blocked:
      "Bro, aku gak ngerjain PR! Aku di sini cuma buat rizz dan obrolan nyata 😂",
    unclear:
      "Tanya aku tentang flirting, comeback, atau cara membawa diri seperti pria 👀",
    flirtIntro: "Ini beberapa kalimat keren! Ucapkan dengan percaya diri 🔥",
    savageIntro: "Balasan es batu datang 🧊",
    manlyIntro: "Pria sejati menanganinya begini. Catat ya 👑",
  },
  malay: {
    greeting:
      "Hai! Saya Umesh Mishra 😎 Penasihat alpha peribadi anda. Tanya saya tentang merayu, balasan savage, atau cara bercakap seperti lelaki sejati! 🔥",
    blocked:
      "Bro, saya tak buat kerja rumah! Saya di sini untuk rizz dan cakap benar sahaja 😂",
    unclear:
      "Tanya saya tentang rayuan, comeback atau cara bawa diri seperti lelaki 👀",
    flirtIntro: "Ini beberapa ayat mulus! Cakap dengan yakin 🔥",
    savageIntro: "Balasan beku datang 🧊",
    manlyIntro: "Lelaki sejati buat macam ni. Ambil nota 👑",
  },
  swahili: {
    greeting:
      "Habari! Mimi ni Umesh Mishra 😎 Mshauri wako wa kibinafsi. Niulize kuhusu kupendezana, majibu ya savage, au jinsi ya kuzungumza kama mwanaume wa kweli! 🔥",
    blocked:
      "Bro, sifanyi kazi za nyumbani! Niko hapa kwa rizz na mazungumzo ya kweli tu 😂",
    unclear:
      "Niulize kuhusu kupendezana, comebacks, au jinsi ya kujitendea kama mwanaume 👀",
    flirtIntro: "Hizi ni mistari laini! Sema kwa ujasiri 🔥",
    savageIntro: "Majibu baridi yanakuja 🧊",
    manlyIntro: "Wanaume wa kweli wanafanya hivi. Andika 👑",
  },
  yoruba: {
    greeting:
      "Ẹ káàárọ̀! Mo jẹ Umesh Mishra 😎 Oludamoran alpha rẹ. Beere mi nipa ifẹ, awọn idahun savage, tabi bii a ṣe n sọrọ bi ọkunrin gidi! 🔥",
    blocked: "Ọmọ, mi ò ṣe iṣẹ ile! Mo wà nibi fun rizz ati ọrọ otitọ nikan 😂",
    unclear:
      "Beere mi nipa ife, comebacks tabi bii o ṣe le gbe ararẹ bi ọkunrin 👀",
    flirtIntro: "Eyi ni awọn ila didan! Sọ pẹlu igboya 🔥",
    savageIntro: "Awọn idahun tutu n bọ 🧊",
    manlyIntro: "Awọn ọkunrin gidi n ṣe bẹ. Kọ silẹ 👑",
  },
  amharic: {
    greeting:
      "ሰላም! እኔ Umesh Mishra ነኝ 😎 የግል አልፋ አማካሪህ። ስለፍቅር ጨዋታ፣ savage ምላሾች፣ ወይም እንደ እውነተኛ ወንድ ስለ መናገር ጠይቀኝ! 🔥",
    blocked: "ወንድሜ፣ የቤት ሥራ አልሠራም! እዚህ ለrizz እና ለእውነተኛ ንግግር ብቻ ነኝ 😂",
    unclear: "ስለፍቅር ጨዋታ፣ comeback ወይም እንደ ወንድ ስለ ራስህ ጠይቅ 👀",
    flirtIntro: "እነዚህ ቀለለ ቃላት ናቸው! በኩራት ተናገር 🔥",
    savageIntro: "ቀዝቃዛ ምላሾች እየመጡ ናቸው 🧊",
    manlyIntro: "እውነተኛ ወንዶች እንዲህ ያደርጋሉ። ጻፍ 👑",
  },
  persian: {
    greeting:
      "سلام! من Umesh Mishra هستم 😎 مشاور آلفای شخصی‌ات. هر چیزی درباره فلرت، پاسخ‌های تهاجمی یا نحوه صحبت مثل یک مرد واقعی بپرس! 🔥",
    blocked: "داداش، من تکلیف نمی‌کنم! فقط اینجا برای ریز و صحبت واقعی هستم 😂",
    unclear: "درباره فلرت، کامبک یا نحوه رفتار مردانه بپرس 👀",
    flirtIntro: "اینجا چند جمله نرم داری! با اعتماد بگو 🔥",
    savageIntro: "پاسخ‌های یخ‌زده در راهند 🧊",
    manlyIntro: "مردان واقعی اینطور رفتار می‌کنند. یادداشت بردار 👑",
  },
  urdu: {
    greeting:
      "ہیلو! میں Umesh Mishra ہوں 😎 آپ کا ذاتی الفا مشیر۔ مجھ سے فلرٹنگ، savage جوابات، یا اصلی مرد کی طرح بات کرنے کے بارے میں پوچھیں! 🔥",
    blocked:
      "یار، میں ہوم ورک نہیں کرتا! یہاں صرف rizz اور real talk کے لیے ہوں 😂",
    unclear: "فلرٹنگ، comeback یا مردانہ انداز کے بارے میں پوچھیں 👀",
    flirtIntro: "یہ لیں کچھ smooth باتیں! اعتماد سے کہیں 🔥",
    savageIntro: "برف جیسے جواب آ رہے ہیں 🧊",
    manlyIntro: "اصل مرد ایسے کرتے ہیں۔ نوٹ کریں 👑",
  },
  bengali: {
    greeting:
      "হ্যালো! আমি Umesh Mishra 😎 আপনার ব্যক্তিগত আলফা পরামর্শদাতা। ফ্লার্টিং, savage রিপ্লাই, বা সত্যিকারের পুরুষের মতো কথা বলা সম্পর্কে জিজ্ঞেস করুন! 🔥",
    blocked: "ভাই, আমি হোমওয়ার্ক করি না! শুধু rizz আর real talk এর জন্য এখানে আছি 😂",
    unclear: "ফ্লার্টিং, comeback, বা পুরুষের মতো আচরণ সম্পর্কে জিজ্ঞেস করুন 👀",
    flirtIntro: "এই নিন কিছু মসৃণ লাইন! আত্মবিশ্বাসের সাথে বলুন 🔥",
    savageIntro: "বরফ ঠান্ডা রিপ্লাই আসছে 🧊",
    manlyIntro: "সত্যিকারের পুরুষ এভাবে করে। নোট করুন 👑",
  },
  tamil: {
    greeting:
      "வணக்கம்! நான் Umesh Mishra 😎 உங்கள் தனிப்பட்ட ஆல்பா ஆலோசகர். ஃப்ளர்டிங், savage பதில்கள் அல்லது உண்மையான ஆணாக பேசுவது பற்றி கேளுங்கள்! 🔥",
    blocked: "டா, நான் ஹோம்வொர்க் செய்வதில்லை! இங்கே rizz மற்றும் real talk மட்டுமே 😂",
    unclear: "ஃப்ளர்டிங், comeback அல்லது ஆண்மையான நடத்தை பற்றி கேளுங்கள் 👀",
    flirtIntro: "இதோ சில smooth வரிகள்! நம்பிக்கையுடன் சொல்லுங்கள் 🔥",
    savageIntro: "ஐஸ் கோல்ட் பதில்கள் வருகின்றன 🧊",
    manlyIntro: "உண்மையான ஆண்கள் இப்படி செய்கிறார்கள். குறிப்பெடுங்கள் 👑",
  },
  telugu: {
    greeting:
      "నమస్కారం! నేను Umesh Mishra 😎 మీ వ్యక్తిగత ఆల్ఫా సలహాదారుడిని. ఫ్లర్టింగ్, savage రిప్లైలు, లేదా నిజమైన మగవాడిలా మాట్లాడడం గురించి అడగండి! 🔥",
    blocked: "బ్రో, నేను హోమ్‌వర్క్ చేయను! ఇక్కడ rizz మరియు real talk కోసం మాత్రమే 😂",
    unclear: "ఫ్లర్టింగ్, comeback, లేదా మగతనంగా నడవడం గురించి అడగండి 👀",
    flirtIntro: "ఇవి smooth లైన్లు! నమ్మకంగా చెప్పండి 🔥",
    savageIntro: "Ice cold రిప్లైలు వస్తున్నాయి 🧊",
    manlyIntro: "నిజమైన మగవాళ్ళు ఇలా చేస్తారు. నోట్స్ తీసుకోండి 👑",
  },
  marathi: {
    greeting:
      "नमस्कार! मी Umesh Mishra आहे 😎 तुमचा वैयक्तिक अल्फा सल्लागार. फ्लर्टिंग, savage उत्तरे किंवा खऱ्या पुरुषाप्रमाणे बोलण्याबद्दल विचारा! 🔥",
    blocked: "भाऊ, मी होमवर्क करत नाही! इथे फक्त rizz आणि real talk साठी आहे 😂",
    unclear: "फ्लर्टिंग, comeback किंवा पुरुषासारखे वागण्याबद्दल विचारा 👀",
    flirtIntro: "हे smooth lines घ्या! आत्मविश्वासाने बोला 🔥",
    savageIntro: "बर्फासारखी उत्तरे येत आहेत 🧊",
    manlyIntro: "खरे पुरुष असे करतात. नोट्स घ्या 👑",
  },
  punjabi: {
    greeting:
      "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ Umesh Mishra ਹਾਂ 😎 ਤੁਹਾਡਾ ਨਿੱਜੀ ਅਲਫਾ ਸਲਾਹਕਾਰ। ਫਲਰਟਿੰਗ, savage ਜਵਾਬਾਂ ਜਾਂ ਅਸਲ ਮਰਦ ਵਾਂਗ ਬੋਲਣ ਬਾਰੇ ਪੁੱਛੋ! 🔥",
    blocked: "ਯਾਰ, ਮੈਂ ਹੋਮਵਰਕ ਨਹੀਂ ਕਰਦਾ! ਇੱਥੇ ਸਿਰਫ਼ rizz ਅਤੇ real talk ਲਈ ਹਾਂ 😂",
    unclear: "ਫਲਰਟਿੰਗ, comeback ਜਾਂ ਮਰਦਾਨਾ ਵਿਵਹਾਰ ਬਾਰੇ ਪੁੱਛੋ 👀",
    flirtIntro: "ਇਹ smooth ਲਾਈਨਾਂ ਲਓ! ਭਰੋਸੇ ਨਾਲ ਬੋਲੋ 🔥",
    savageIntro: "ਬਰਫ਼ ਠੰਢੇ ਜਵਾਬ ਆ ਰਹੇ ਨੇ 🧊",
    manlyIntro: "ਅਸਲ ਮਰਦ ਇਸ ਤਰ੍ਹਾਂ ਕਰਦੇ ਨੇ। ਨੋਟ ਕਰੋ 👑",
  },
  gujarati: {
    greeting:
      "નમસ્તે! હું Umesh Mishra છું 😎 તમારો વ્યક્તિગત આલ્ફા સલાહકાર. ફ્લર્ટિંગ, savage જવાબો, અથવા ખરા પુરુષ જેવી વાત કરવા વિશે પૂછો! 🔥",
    blocked: "ભાઈ, હું હોમવર્ક નથી કરતો! અહીં ફક્ત rizz અને real talk માટે 😂",
    unclear: "ફ્લર્ટિંગ, comeback, અથવા પુરુષ જેવું વર્તન વિશે પૂછો 👀",
    flirtIntro: "આ smooth lines લો! આત્મવિશ્વાસ સાથે બોલો 🔥",
    savageIntro: "બરફ જેવા ઠંડા જવાબ આવી રહ્યા છે 🧊",
    manlyIntro: "ખરા પુરુષો આ રીતે કરે છે. નોંધ લો 👑",
  },
  kannada: {
    greeting:
      "ನಮಸ್ಕಾರ! ನಾನು Umesh Mishra 😎 ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಆಲ್ಫಾ ಸಲಹೆಗಾರ. ಫ್ಲರ್ಟಿಂಗ್, savage ಉತ್ತರಗಳು ಅಥವಾ ನಿಜವಾದ ಗಂಡಸಿನಂತೆ ಮಾತನಾಡುವ ಬಗ್ಗೆ ಕೇಳಿ! 🔥",
    blocked: "ಮಚ್ಚ, ನಾನು ಹೋಂವರ್ಕ್ ಮಾಡಲ್ಲ! ಇಲ್ಲಿ ಫಕ್ತ rizz ಮತ್ತು real talk ಗಾಗಿ 😂",
    unclear: "ಫ್ಲರ್ಟಿಂಗ್, comeback, ಅಥವಾ ಗಂಡಸ್ತನದ ನಡತೆ ಬಗ್ಗೆ ಕೇಳಿ 👀",
    flirtIntro: "ಇಲ್ಲಿ smooth ಲೈನ್ಸ್ ಇವೆ! ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಹೇಳಿ 🔥",
    savageIntro: "ಐಸ್ ಕೋಲ್ಡ್ ಉತ್ತರಗಳು ಬರ್ತಿದ್ದಾವೆ 🧊",
    manlyIntro: "ನಿಜವಾದ ಗಂಡಸರು ಹೀಗೆ ಮಾಡ್ತಾರೆ. ನೋಟ್ಸ್ ತಗೊಳ್ಳಿ 👑",
  },
  malayalam: {
    greeting:
      "നമസ്കാരം! ഞാൻ Umesh Mishra ആണ് 😎 നിങ്ങളുടെ സ്വകാര്യ ആൽഫ ഉപദേഷ്ടാവ്. ഫ്ലർട്ടിംഗ്, savage മറുപടികൾ, അല്ലെങ്കിൽ യഥാർത്ഥ പുരുഷനെ പോലെ സംസാരിക്കുന്നതിനെ കുറിച്ച് ചോദിക്കൂ! 🔥",
    blocked: "ഡാ, ഞാൻ ഹോം‌വർക്ക് ചെയ്യില്ല! ഇവിടെ rizz ഉം real talk ഉം മാത്രം 😂",
    unclear: "ഫ്ലർട്ടിംഗ്, comeback, അല്ലെങ്കിൽ പൗരുഷ പെരുമാറ്റം കുറിച്ച് ചോദിക്കൂ 👀",
    flirtIntro: "ഇതാ smooth ലൈനുകൾ! ആത്മവിശ്വാസത്തോടെ പറയൂ 🔥",
    savageIntro: "ഐസ് കോൾഡ് മറുപടികൾ വരുന്നു 🧊",
    manlyIntro: "യഥാർത്ഥ പുരുഷന്മാർ ഇങ്ങനെ ചെയ്യുന്നു. നോട്ട് ചെയ്യൂ 👑",
  },
  dutch: {
    greeting:
      "Hé! Ik ben Umesh Mishra 😎 Jouw persoonlijke alpha-adviseur. Vraag me alles over flirten, savage antwoorden of hoe je praat als een echte man! 🔥",
    blocked:
      "Bro, ik maak geen huiswerk! Ik ben hier alleen voor rizz en echte talk 😂",
    unclear:
      "Vraag me over flirten, comebacks of hoe je je gedraagt als een man 👀",
    flirtIntro: "Hier zijn wat soepele zinnen! Zeg ze met vertrouwen 🔥",
    savageIntro: "IJskoude antwoorden komen eraan 🧊",
    manlyIntro: "Echte mannen doen het zo. Maak aantekeningen 👑",
  },
  swedish: {
    greeting:
      "Tjena! Jag är Umesh Mishra 😎 Din personliga alpha-rådgivare. Fråga mig om flirt, brutala svar eller hur man pratar som en riktig man! 🔥",
    blocked:
      "Bro, jag gör inte läxor! Jag är här bara för rizz och riktig snack 😂",
    unclear:
      "Fråga mig om flirt, comebacks eller hur du beter dig som en man 👀",
    flirtIntro: "Här är några smidiga rader! Säg dem med självförtroende 🔥",
    savageIntro: "Iskalla svar på väg 🧊",
    manlyIntro: "Riktiga män gör det så här. Anteckna 👑",
  },
  norwegian: {
    greeting:
      "Hei! Jeg er Umesh Mishra 😎 Din personlige alpha-rådgiver. Spør meg om flørting, brutale svar eller hvordan man snakker som en ekte mann! 🔥",
    blocked:
      "Bro, jeg gjør ikke lekser! Jeg er her bare for rizz og ekte prat 😂",
    unclear:
      "Spør meg om flørting, comebacks eller hvordan du oppfører deg som en mann 👀",
    flirtIntro: "Her er noen glatte replikker! Si dem med selvtillit 🔥",
    savageIntro: "Iskaldt svar kommer 🧊",
    manlyIntro: "Ekte menn gjør det slik. Ta notater 👑",
  },
  danish: {
    greeting:
      "Hej! Jeg er Umesh Mishra 😎 Din personlige alpha-rådgiver. Spørg mig om flirt, brutale svar eller hvordan man taler som en rigtig mand! 🔥",
    blocked:
      "Bro, jeg laver ikke lektier! Jeg er her kun for rizz og rigtig snak 😂",
    unclear:
      "Spørg mig om flirt, comebacks eller hvordan du opfører dig som en mand 👀",
    flirtIntro: "Her er nogle glatte sætninger! Sig dem med selvtillid 🔥",
    savageIntro: "Iskolde svar på vej 🧊",
    manlyIntro: "Rigtige mænd gør det sådan. Tag noter 👑",
  },
  finnish: {
    greeting:
      "Hei! Olen Umesh Mishra 😎 Henkilökohtainen alpha-neuvonantajasi. Kysy minulta flirttelystä, röyhkeistä vastauksista tai kuinka puhua kuin oikea mies! 🔥",
    blocked:
      "Bro, en tee läksyjä! Olen täällä vain rizzille ja aidolle jutulle 😂",
    unclear:
      "Kysy minulta flirttelystä, comebackeista tai kuinka käyttäydyt kuin mies 👀",
    flirtIntro: "Tässä joitain sujuvia lauseita! Sano ne luottavaisesti 🔥",
    savageIntro: "Jäiset vastaukset tulossa 🧊",
    manlyIntro: "Oikeat miehet hoitavat sen näin. Ota muistiinpanoja 👑",
  },
  polish: {
    greeting:
      "Hej! Jestem Umesh Mishra 😎 Twój osobisty doradca alpha. Pytaj mnie o flirty, odpowiedzi savage lub jak mówić jak prawdziwy mężczyzna! 🔥",
    blocked:
      "Bro, nie odrabiam pracy domowej! Jestem tu tylko dla rizz i prawdziwej rozmowy 😂",
    unclear:
      "Pytaj mnie o flirty, comebacks lub jak zachowywać się jak mężczyzna 👀",
    flirtIntro: "Masz kilka płynnych tekstów! Mów z pewnością siebie 🔥",
    savageIntro: "Lodowate odpowiedzi nadchodzą 🧊",
    manlyIntro: "Prawdziwi mężczyźni robią to tak. Zanotuj 👑",
  },
  romanian: {
    greeting:
      "Salut! Sunt Umesh Mishra 😎 Consilierul tău alpha personal. Întreabă-mă despre flirt, replici savage sau cum să vorbești ca un bărbat adevărat! 🔥",
    blocked:
      "Bro, nu fac teme! Sunt aici doar pentru rizz și vorbit adevărat 😂",
    unclear:
      "Întreabă-mă despre flirt, comebacks sau cum să te comporți ca un bărbat 👀",
    flirtIntro: "Iată câteva replici fine! Spune-le cu încredere 🔥",
    savageIntro: "Răspunsuri de gheață vin 🧊",
    manlyIntro: "Bărbații adevărați fac asta. Ia notițe 👑",
  },
  czech: {
    greeting:
      "Ahoj! Jsem Umesh Mishra 😎 Tvůj osobní alpha poradce. Ptej se mě na flirt, savage odpovědi nebo jak mluvit jako opravdový chlap! 🔥",
    blocked:
      "Bro, nedělám domácí úkoly! Jsem tu jen pro rizz a skutečný rozhovor 😂",
    unclear: "Ptej se mě na flirt, comebacky nebo jak se chovat jako chlap 👀",
    flirtIntro: "Tady máš hladké věty! Říkej je s sebevědomím 🔥",
    savageIntro: "Ledové odpovědi přichází 🧊",
    manlyIntro: "Opravdoví chlapi to dělají takhle. Poznamenej si 👑",
  },
  hungarian: {
    greeting:
      "Szia! Umesh Mishra vagyok 😎 A személyes alpha tanácsadód. Kérdezz tőlem flörtölésről, savage válaszokról vagy hogyan kell igazi férfiként beszélni! 🔥",
    blocked:
      "Bro, nem csinálom a házi feladatot! Csak rizz és valódi talk miatt vagyok itt 😂",
    unclear:
      "Kérdezz flörtölésről, comebackekről vagy férfias viselkedésről 👀",
    flirtIntro: "Íme néhány sima mondat! Mondd magabiztosan 🔥",
    savageIntro: "Jeges válaszok jönnek 🧊",
    manlyIntro: "Az igazi férfiak így csinálják. Jegyezd fel 👑",
  },
  greek: {
    greeting:
      "Γεια! Είμαι ο Umesh Mishra 😎 Ο προσωπικός σου alpha σύμβουλος. Ρώτησέ με για το φλερτ, άγριες απαντήσεις ή πώς να μιλάς σαν αληθινός άνδρας! 🔥",
    blocked:
      "Bro, δεν κάνω宿題! Είμαι εδώ μόνο για rizz και αληθινή κουβέντα 😂",
    unclear: "Ρώτησέ με για φλερτ, comebacks ή ανδρική συμπεριφορά 👀",
    flirtIntro: "Εδώ είναι μερικές ομαλές γραμμές! Πες τες με αυτοπεποίθηση 🔥",
    savageIntro: "Παγωμένες απαντήσεις έρχονται 🧊",
    manlyIntro: "Οι αληθινοί άνδρες το κάνουν έτσι. Σημείωσε 👑",
  },
  hebrew: {
    greeting:
      "שלום! אני Umesh Mishra 😎 היועץ האלפא האישי שלך. שאל אותי על פלירטוט, תגובות savage או איך לדבר כמו גבר אמיתי! 🔥",
    blocked: "אחי, אני לא עושה שיעורי בית! אני כאן רק לrizz ולשיחה אמיתית 😂",
    unclear: "שאל על פלירטוט, comebacks או התנהגות גברית 👀",
    flirtIntro: "הנה כמה שורות חלקות! אמור אותן בביטחון 🔥",
    savageIntro: "תגובות קפואות בדרך 🧊",
    manlyIntro: "גברים אמיתיים עושים את זה כך. רשום 👑",
  },
  ukrainian: {
    greeting:
      "Привіт! Я Umesh Mishra 😎 Твій особистий альфа-радник. Питай мене про флірт, жорсткі відповіді або як говорити як справжній чоловік! 🔥",
    blocked:
      "Братан, я не роблю домашку! Тут тільки rizz і справжня розмова 😂",
    unclear: "Питай про флірт, камбеки або чоловічу поведінку 👀",
    flirtIntro: "Ось плавні фрази! Говори впевнено 🔥",
    savageIntro: "Крижані відповіді летять 🧊",
    manlyIntro: "Справжні чоловіки роблять так. Запам'ятай 👑",
  },
};

type RegionGroup = {
  label: string;
  keys: string[];
};

type LanguageOption = {
  key: string;
  label: string;
  flag: string;
};

const ALL_LANGUAGES: LanguageOption[] = [
  { key: "english", label: "English", flag: "🇬🇧" },
  { key: "french", label: "Français", flag: "🇫🇷" },
  { key: "german", label: "Deutsch", flag: "🇩🇪" },
  { key: "spanish", label: "Español", flag: "🇪🇸" },
  { key: "portuguese", label: "Português", flag: "🇵🇹" },
  { key: "italian", label: "Italiano", flag: "🇮🇹" },
  { key: "russian", label: "Русский", flag: "🇷🇺" },
  { key: "dutch", label: "Nederlands", flag: "🇳🇱" },
  { key: "swedish", label: "Svenska", flag: "🇸🇪" },
  { key: "norwegian", label: "Norsk", flag: "🇳🇴" },
  { key: "danish", label: "Dansk", flag: "🇩🇰" },
  { key: "finnish", label: "Suomi", flag: "🇫🇮" },
  { key: "polish", label: "Polski", flag: "🇵🇱" },
  { key: "romanian", label: "Română", flag: "🇷🇴" },
  { key: "czech", label: "Čeština", flag: "🇨🇿" },
  { key: "hungarian", label: "Magyar", flag: "🇭🇺" },
  { key: "greek", label: "Ελληνικά", flag: "🇬🇷" },
  { key: "ukrainian", label: "Українська", flag: "🇺🇦" },
  { key: "hindi", label: "हिंदी", flag: "🇮🇳" },
  { key: "arabic", label: "عربي", flag: "🇸🇦" },
  { key: "japanese", label: "日本語", flag: "🇯🇵" },
  { key: "chinese", label: "中文", flag: "🇨🇳" },
  { key: "korean", label: "한국어", flag: "🇰🇷" },
  { key: "turkish", label: "Türkçe", flag: "🇹🇷" },
  { key: "thai", label: "ภาษาไทย", flag: "🇹🇭" },
  { key: "vietnamese", label: "Tiếng Việt", flag: "🇻🇳" },
  { key: "indonesian", label: "Bahasa Indo", flag: "🇮🇩" },
  { key: "malay", label: "Bahasa Melayu", flag: "🇲🇾" },
  { key: "persian", label: "فارسی", flag: "🇮🇷" },
  { key: "urdu", label: "اردو", flag: "🇵🇰" },
  { key: "bengali", label: "বাংলা", flag: "🇧🇩" },
  { key: "tamil", label: "தமிழ்", flag: "🇮🇳" },
  { key: "telugu", label: "తెలుగు", flag: "🇮🇳" },
  { key: "marathi", label: "मराठी", flag: "🇮🇳" },
  { key: "punjabi", label: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
  { key: "gujarati", label: "ગુજરાતી", flag: "🇮🇳" },
  { key: "kannada", label: "ಕನ್ನಡ", flag: "🇮🇳" },
  { key: "malayalam", label: "മലയാളം", flag: "🇮🇳" },
  { key: "hebrew", label: "עברית", flag: "🇮🇱" },
  { key: "swahili", label: "Kiswahili", flag: "🇰🇪" },
  { key: "yoruba", label: "Yorùbá", flag: "🇳🇬" },
  { key: "amharic", label: "አማርኛ", flag: "🇪🇹" },
  { key: "nepali", label: "नेपाली", flag: "🇳🇵" },
  { key: "chhetri", label: "छेत्री", flag: "🏔️" },
  { key: "bahun", label: "बाहुन", flag: "📿" },
  { key: "gurung", label: "गुरुङ", flag: "⛰️" },
  { key: "newar", label: "नेवार", flag: "🏛️" },
  { key: "chaudhary", label: "चौधरी", flag: "🌾" },
  { key: "bhanjai", label: "भन्जाई", flag: "🌿" },
  { key: "tamang", label: "तामाङ", flag: "🥁" },
  { key: "rai", label: "राई", flag: "⚔️" },
  { key: "limbu", label: "लिम्बु", flag: "🏹" },
  { key: "magar", label: "मगर", flag: "🗡️" },
];

const REGION_GROUPS: RegionGroup[] = [
  {
    label: "🌍 World",
    keys: [
      "english",
      "french",
      "german",
      "spanish",
      "portuguese",
      "italian",
      "russian",
      "dutch",
      "swedish",
      "norwegian",
      "danish",
      "finnish",
      "polish",
      "romanian",
      "czech",
      "hungarian",
      "greek",
      "ukrainian",
    ],
  },
  {
    label: "🌏 Asia",
    keys: [
      "hindi",
      "arabic",
      "japanese",
      "chinese",
      "korean",
      "turkish",
      "thai",
      "vietnamese",
      "indonesian",
      "malay",
      "persian",
      "urdu",
      "bengali",
      "tamil",
      "telugu",
      "marathi",
      "punjabi",
      "gujarati",
      "kannada",
      "malayalam",
      "hebrew",
    ],
  },
  {
    label: "🌎 Other",
    keys: ["swahili", "yoruba", "amharic"],
  },
  {
    label: "🇳🇵 Nepal",
    keys: [
      "nepali",
      "chhetri",
      "bahun",
      "gurung",
      "newar",
      "chaudhary",
      "bhanjai",
      "tamang",
      "rai",
      "limbu",
      "magar",
    ],
  },
];

const LANG_MAP = Object.fromEntries(ALL_LANGUAGES.map((l) => [l.key, l]));

const FLIRT_KEYWORDS = [
  "flirt",
  "pickup",
  "girl",
  "rizz",
  "romantic",
  "cute",
  "love",
  "impress",
  "approach",
  "line",
  "pick up",
  "प्रेम",
  "flirting",
  "ladki",
  "mohabbat",
  "pyar",
];
const SAVAGE_KEYWORDS = [
  "savage",
  "comeback",
  "roast",
  "shutdown",
  "reply",
  "clap back",
  "burn",
  "insult",
  "jawab",
  "जवाफ",
  "जवाब",
];
const MANLY_KEYWORDS = [
  "man",
  "confidence",
  "alpha",
  "talk",
  "speak",
  "carry",
  "gym",
  "date",
  "office",
  "street",
  "how to",
  "mard",
  "मर्द",
  "आदमी",
];
const BLOCKLIST = [
  "homework",
  "math",
  "science",
  "history",
  "chemistry",
  "biology",
  "essay",
  "assignment",
  "class",
  "book",
  "school",
  "solve",
  "exam",
  "test",
  "subject",
  "lesson",
  "teacher",
  "study",
  "calculate",
  "equation",
  "परीक्षा",
  "पढाई",
  "गृहकार्य",
];

function randomItems<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function getResponse(input: string, lang: string): Message {
  const lower = input.toLowerCase();
  const id = String(Date.now() + Math.random());
  const L = LANG_DATA[lang] ?? LANG_DATA.english;

  if (BLOCKLIST.some((w) => lower.includes(w))) {
    return { id, role: "um", text: L.blocked };
  }

  const isFlirt = FLIRT_KEYWORDS.some((w) => lower.includes(w));
  const isSavage = SAVAGE_KEYWORDS.some((w) => lower.includes(w));
  const isManly = MANLY_KEYWORDS.some((w) => lower.includes(w));

  if (!isFlirt && !isSavage && !isManly) {
    return { id, role: "um", text: L.unclear };
  }

  if (isFlirt) {
    const cats = Object.keys(lines) as Array<keyof typeof lines>;
    const cat = cats[Math.floor(Math.random() * cats.length)];
    const picks = randomItems(lines[cat], 3);
    return {
      id,
      role: "um",
      text: `${L.flirtIntro} (${cat})`,
      items: picks.map((line) => ({ reply: line })),
    };
  }

  if (isSavage) {
    const cats: SavageCategory[] = [
      "comebacks",
      "roasts",
      "shutdowns",
      "cold",
      "confidence",
    ];
    const cat = cats[Math.floor(Math.random() * cats.length)];
    const picks = randomItems(savageData[cat], 2);
    return {
      id,
      role: "um",
      text: L.savageIntro,
      items: picks.map((e) => ({ prompt: e.prompt, reply: e.reply })),
    };
  }

  const manlyCats: ManlyCategory[] = [
    "date",
    "gym",
    "street",
    "office",
    "conflict",
  ];
  const manlyCat = manlyCats[Math.floor(Math.random() * manlyCats.length)];
  const manlyPicks = randomItems(manlyData[manlyCat], 2);
  return {
    id,
    role: "um",
    text: L.manlyIntro,
    items: manlyPicks.map((e) => ({ prompt: e.prompt, reply: e.reply })),
  };
}

function TypingIndicator() {
  return (
    <div className="flex gap-2 justify-start">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0 mt-0.5 border border-amber-300">
        <span className="text-zinc-900 font-extrabold text-[9px] leading-none">
          UM
        </span>
      </div>
      <div className="px-3.5 py-3 rounded-2xl rounded-bl-sm bg-zinc-800 border border-zinc-700 flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-amber-400 block"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function StarRating({
  messageId,
  ratings,
  onRate,
  onSpeak,
}: {
  messageId: string;
  ratings: Record<string, number>;
  onRate: (id: string, val: number) => void;
  onSpeak: () => void;
}) {
  const current = ratings[messageId];
  const rated = current !== undefined;
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex items-center gap-1.5 mt-1 ml-9">
      <button
        type="button"
        onClick={onSpeak}
        data-ocid="um_chat.button"
        title="Replay voice"
        className="w-5 h-5 flex items-center justify-center rounded-full text-zinc-500 hover:text-amber-400 transition-colors mr-0.5"
      >
        <Volume2 className="w-3 h-3" />
      </button>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={rated}
          onClick={() => onRate(messageId, star)}
          onMouseEnter={() => !rated && setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className={`transition-transform ${
            rated ? "cursor-default" : "cursor-pointer hover:scale-110"
          }`}
          aria-label={`Rate ${star} stars`}
        >
          <Star
            className="w-4 h-4"
            style={{
              color: star <= (hovered || current || 0) ? "#f59e0b" : "#52525b",
              fill: star <= (hovered || current || 0) ? "#f59e0b" : "none",
            }}
          />
        </button>
      ))}
      {rated && (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs text-amber-400/80 ml-1"
        >
          Thanks! 🙏
        </motion.span>
      )}
    </div>
  );
}

function getLangCode(langKey: string): string {
  const map: Record<string, string> = {
    english: "en-US",
    french: "fr-FR",
    german: "de-DE",
    spanish: "es-ES",
    portuguese: "pt-PT",
    italian: "it-IT",
    russian: "ru-RU",
    dutch: "nl-NL",
    swedish: "sv-SE",
    norwegian: "nb-NO",
    danish: "da-DK",
    finnish: "fi-FI",
    polish: "pl-PL",
    romanian: "ro-RO",
    czech: "cs-CZ",
    hungarian: "hu-HU",
    greek: "el-GR",
    ukrainian: "uk-UA",
    hindi: "hi-IN",
    arabic: "ar-SA",
    japanese: "ja-JP",
    chinese: "zh-CN",
    korean: "ko-KR",
    turkish: "tr-TR",
    thai: "th-TH",
    vietnamese: "vi-VN",
    indonesian: "id-ID",
    malay: "ms-MY",
    persian: "fa-IR",
    urdu: "ur-PK",
    bengali: "bn-BD",
    tamil: "ta-IN",
    telugu: "te-IN",
    marathi: "mr-IN",
    punjabi: "pa-IN",
    gujarati: "gu-IN",
    kannada: "kn-IN",
    malayalam: "ml-IN",
    hebrew: "he-IL",
    swahili: "sw-KE",
    yoruba: "yo-NG",
    amharic: "am-ET",
    nepali: "ne-NP",
    chhetri: "ne-NP",
    bahun: "ne-NP",
    gurung: "ne-NP",
    newar: "ne-NP",
    chaudhary: "ne-NP",
    bhanjai: "ne-NP",
    tamang: "ne-NP",
    rai: "ne-NP",
    limbu: "ne-NP",
    magar: "ne-NP",
  };
  return map[langKey] ?? "en-US";
}

export function UMAIChat() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("english");
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: "greeting", role: "um", text: LANG_DATA.english.greeting },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [voiceState, setVoiceState] = useState<
    "listening" | "thinking" | "speaking"
  >("listening");
  const [voiceLiveTranscript, setVoiceLiveTranscript] = useState("");
  const [voiceLastResponse, setVoiceLastResponse] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const voiceRecognitionRef = useRef<any>(null);
  const isSpeakingRef = useRef(false);
  // Rate limiting & bot protection
  const msgTimestampsRef = useRef<number[]>([]);
  const lastSentTimeRef = useRef<number>(0);
  const lastSentContentRef = useRef<string>("");
  const [securityWarning, setSecurityWarning] = useState<string>("");
  const [rateLimitCountdown, setRateLimitCountdown] = useState<number>(0);
  const rateLimitTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isSpeechSupported =
    typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 300);
    }
  }, [open]);

  const scrollToBottom = () =>
    setTimeout(
      () => bottomRef.current?.scrollIntoView({ behavior: "smooth" }),
      50,
    );

  // ── Voice Output ─────────────────────────────────────────────────────
  const speakText = useCallback(
    (text: string) => {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langCode = getLangCode(lang);
      utterance.lang = langCode;
      utterance.pitch = 1.05;
      utterance.rate = 0.9;
      utterance.volume = 1.0;
      const applyVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const prefix = langCode.split("-")[0];
        const maleVoice = voices.find(
          (v) =>
            v.name.toLowerCase().includes("male") && v.lang.startsWith(prefix),
        );
        const langVoice = voices.find((v) => v.lang.startsWith(prefix));
        utterance.voice = maleVoice ?? langVoice ?? voices[0] ?? null;
        window.speechSynthesis.speak(utterance);
      };
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        applyVoice();
      } else {
        window.speechSynthesis.addEventListener("voiceschanged", applyVoice, {
          once: true,
        });
      }
    },
    [lang],
  );

  // Auto-speak new UM messages when voice is enabled
  useEffect(() => {
    if (!voiceEnabled || !open) return;
    const lastMsg = messages[messages.length - 1];
    if (lastMsg?.role === "um") {
      const timer = setTimeout(() => speakText(lastMsg.text), 150);
      return () => clearTimeout(timer);
    }
  }, [messages, voiceEnabled, open, speakText]);

  // Stop speech when chat closes
  useEffect(() => {
    if (!open) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      voiceRecognitionRef.current?.abort();
      isSpeakingRef.current = false;
      setVoiceMode(false);
      setVoiceLiveTranscript("");
      setVoiceLastResponse("");
    }
  }, [open]);

  // ── Voice Input ──────────────────────────────────────────────────────
  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const recognition = new SR();
    recognition.lang = getLangCode(lang);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (e: any) => {
      const transcript = (e.results[0][0].transcript as string).trim();
      setIsListening(false);
      if (!transcript) return;
      const userMsg: Message = {
        id: String(Date.now()),
        role: "user",
        text: transcript,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);
      scrollToBottom();
      setTimeout(() => {
        const aiMsg = getResponse(transcript, lang);
        setIsTyping(false);
        setMessages((prev) => [...prev, aiMsg]);
        scrollToBottom();
      }, 900);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  // ── ChatGPT-style Voice Mode ─────────────────────────────────────────

  const startVoiceRecognition = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      const recognition = new SR();
      recognition.lang = getLangCode(lang);
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onresult = (e: any) => {
        const results = e.results;
        const latest = results[results.length - 1];
        const transcript = (latest[0].transcript as string).trim();
        if (latest.isFinal) {
          setVoiceLiveTranscript(transcript);
          handleVoiceInput(transcript);
        } else {
          setVoiceLiveTranscript(transcript);
        }
      };

      recognition.onerror = () => {
        setVoiceState("listening");
        setVoiceLiveTranscript("");
        setTimeout(() => {
          if (!isSpeakingRef.current) startVoiceRecognition();
        }, 800);
      };

      recognition.onend = () => {
        // will be restarted by the flow
      };

      voiceRecognitionRef.current = recognition;
      recognition.start();
      setVoiceState("listening");
    } catch {
      // ignore
    }
  };

  const handleVoiceInput = (transcript: string) => {
    if (!transcript) {
      startVoiceRecognition();
      return;
    }
    window.speechSynthesis?.cancel();
    isSpeakingRef.current = false;
    setVoiceState("thinking");
    setVoiceLiveTranscript(transcript);

    const userMsg: Message = {
      id: String(Date.now()),
      role: "user",
      text: transcript,
    };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const aiMsg = getResponse(transcript, lang);
      setMessages((prev) => [...prev, aiMsg]);
      setVoiceLastResponse(aiMsg.text);
      setVoiceState("speaking");
      speakVoiceResponse(aiMsg.text);
    }, 900);
  };

  const speakVoiceResponse = (text: string) => {
    if (!window.speechSynthesis) {
      setVoiceState("listening");
      startVoiceRecognition();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langCode = getLangCode(lang);
    utterance.lang = langCode;
    utterance.pitch = 1.05;
    utterance.rate = 0.9;
    utterance.volume = 1.0;
    isSpeakingRef.current = true;

    const onDone = () => {
      isSpeakingRef.current = false;
      setVoiceMode((prev) => {
        if (prev) {
          setVoiceState("listening");
          setVoiceLiveTranscript("");
          setTimeout(() => startVoiceRecognition(), 300);
        }
        return prev;
      });
    };

    utterance.onend = onDone;
    utterance.onerror = onDone;

    const applyVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const prefix = langCode.split("-")[0];
      const maleVoice = voices.find(
        (v) =>
          v.name.toLowerCase().includes("male") && v.lang.startsWith(prefix),
      );
      const langVoice = voices.find((v) => v.lang.startsWith(prefix));
      utterance.voice = maleVoice ?? langVoice ?? voices[0] ?? null;
      window.speechSynthesis.speak(utterance);
    };
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) applyVoice();
    else
      window.speechSynthesis.addEventListener("voiceschanged", applyVoice, {
        once: true,
      });
  };

  const enterVoiceMode = () => {
    window.speechSynthesis?.cancel();
    setVoiceMode(true);
    setVoiceState("listening");
    setVoiceLiveTranscript("");
    setVoiceLastResponse("");
    startVoiceRecognition();
  };

  const exitVoiceMode = () => {
    voiceRecognitionRef.current?.abort();
    window.speechSynthesis?.cancel();
    isSpeakingRef.current = false;
    setVoiceMode(false);
    setVoiceLiveTranscript("");
    setVoiceLastResponse("");
  };

  const interruptAndListen = () => {
    if (voiceState !== "speaking") return;
    window.speechSynthesis?.cancel();
    isSpeakingRef.current = false;
    setVoiceState("listening");
    setVoiceLiveTranscript("");
    startVoiceRecognition();
  };

  const switchLanguage = (newLang: string) => {
    setLang(newLang);
    const L = LANG_DATA[newLang] ?? LANG_DATA.english;
    setMessages([{ id: `greeting-${newLang}`, role: "um", text: L.greeting }]);
  };

  const handleRate = (id: string, val: number) => {
    setRatings((prev) => ({ ...prev, [id]: val }));
  };

  const ratedMessages = Object.values(ratings);
  const avgRating =
    ratedMessages.length > 0
      ? (
          ratedMessages.reduce((a, b) => a + b, 0) / ratedMessages.length
        ).toFixed(1)
      : null;

  const MAX_INPUT = 500;

  const sendMessage = () => {
    const sanitized = input.trim().replace(/[<>`]/g, "");
    const text = sanitized.trim();
    if (!text || isTyping) return;
    if (text.length > MAX_INPUT) return;

    const now = Date.now();

    // Bot speed detection: block if < 800ms since last send
    if (lastSentTimeRef.current && now - lastSentTimeRef.current < 800) {
      setSecurityWarning("Slow down 🤖 Wait a moment before sending again");
      setTimeout(() => setSecurityWarning(""), 2000);
      return;
    }

    // Deduplication: block exact repeat messages
    if (text === lastSentContentRef.current) {
      setSecurityWarning("You already sent that message");
      setTimeout(() => setSecurityWarning(""), 2000);
      return;
    }

    // Rate limiting: max 10 messages per 60 seconds
    const windowStart = now - 60000;
    msgTimestampsRef.current = msgTimestampsRef.current.filter(
      (t) => t > windowStart,
    );
    if (msgTimestampsRef.current.length >= 10) {
      const oldest = msgTimestampsRef.current[0];
      const secondsLeft = Math.ceil((oldest + 60000 - now) / 1000);
      setRateLimitCountdown(secondsLeft);
      if (rateLimitTimerRef.current) clearInterval(rateLimitTimerRef.current);
      rateLimitTimerRef.current = setInterval(() => {
        setRateLimitCountdown((prev) => {
          if (prev <= 1) {
            if (rateLimitTimerRef.current)
              clearInterval(rateLimitTimerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return;
    }

    msgTimestampsRef.current.push(now);
    lastSentTimeRef.current = now;
    lastSentContentRef.current = text;
    setRateLimitCountdown(0);
    setSecurityWarning("");

    const userMsg: Message = { id: String(Date.now()), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    scrollToBottom();

    setTimeout(() => {
      const aiMsg = getResponse(text, lang);
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
      scrollToBottom();
    }, 900);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="w-full max-w-2xl mx-auto" data-ocid="um_chat.panel">
      <AnimatePresence mode="wait">
        {!open && (
          <motion.button
            key="trigger"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setOpen(true)}
            data-ocid="um_chat.open_modal_button"
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 border-amber-400/60 bg-gradient-to-r from-zinc-900 to-zinc-800 shadow-xl hover:shadow-amber-500/20 hover:border-amber-400 transition-all duration-200 group"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shrink-0 border-2 border-amber-300">
              <span className="text-zinc-900 font-extrabold text-sm tracking-tight leading-none">
                UM
              </span>
            </div>
            <div className="flex-1 text-left">
              <div className="text-amber-400 font-bold text-lg leading-tight">
                Chat with Umesh Mishra
              </div>
              <div className="text-zinc-400 text-sm">
                Alpha Advisor • 50+ Languages
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-amber-400/70" />
              <ChevronDown className="w-5 h-5 text-amber-400 group-hover:translate-y-0.5 transition-transform" />
            </div>
          </motion.button>
        )}

        {open && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="rounded-2xl border-2 border-amber-400/60 bg-gradient-to-b from-zinc-900 to-zinc-950 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-700/60 bg-zinc-900">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow border-2 border-amber-300 shrink-0">
                <span className="text-zinc-900 font-extrabold text-xs tracking-tight">
                  UM
                </span>
              </div>
              <div className="flex-1">
                <div className="text-amber-400 font-bold leading-tight">
                  Umesh Mishra
                </div>
                <div className="text-zinc-500 text-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                  Online • Alpha Advisor
                  {avgRating && (
                    <span className="ml-1 text-amber-400 font-medium">
                      • ⭐ {avgRating} ({ratedMessages.length} rating
                      {ratedMessages.length !== 1 ? "s" : ""})
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setVoiceEnabled((prev) => !prev);
                    if (voiceEnabled) window.speechSynthesis?.cancel();
                  }}
                  data-ocid="um_chat.toggle"
                  title={
                    voiceEnabled ? "Mute voice" : "Unmute voice (young male)"
                  }
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                    voiceEnabled
                      ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                      : "hover:bg-zinc-700 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {voiceEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  data-ocid="um_chat.close_button"
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Voice Mode Overlay */}
            {voiceMode && (
              <div
                className="flex flex-col items-center justify-between px-6 py-8 bg-gradient-to-b from-zinc-900 to-zinc-950"
                style={{ minHeight: "420px" }}
              >
                <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
                  {/* Animated Orb */}
                  <button
                    type="button"
                    className="relative cursor-pointer select-none bg-transparent border-0 p-0"
                    onClick={interruptAndListen}
                    title={voiceState === "speaking" ? "Tap to interrupt" : ""}
                    data-ocid="um_chat.canvas_target"
                  >
                    {/* Outer ring 1 */}
                    <motion.div
                      className={`absolute inset-0 rounded-full -m-10 ${
                        voiceState === "listening"
                          ? "bg-green-500/10"
                          : voiceState === "thinking"
                            ? "bg-amber-500/10"
                            : "bg-blue-500/10"
                      }`}
                      animate={
                        voiceState === "listening"
                          ? { scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }
                          : voiceState === "thinking"
                            ? { rotate: 360 }
                            : { scale: [1, 1.2, 0.95, 1] }
                      }
                      transition={
                        voiceState === "thinking"
                          ? {
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }
                          : {
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: 0,
                              ease: "easeInOut",
                            }
                      }
                    />
                    {/* Outer ring 2 */}
                    <motion.div
                      className={`absolute inset-0 rounded-full -m-6 ${
                        voiceState === "listening"
                          ? "bg-green-500/20"
                          : voiceState === "thinking"
                            ? "bg-amber-500/20"
                            : "bg-blue-500/20"
                      }`}
                      animate={
                        voiceState === "listening"
                          ? { scale: [1, 1.25, 1], opacity: [0.6, 0.1, 0.6] }
                          : voiceState === "thinking"
                            ? { rotate: -360 }
                            : { scale: [0.95, 1.15, 1, 0.95] }
                      }
                      transition={
                        voiceState === "thinking"
                          ? {
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }
                          : {
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: 0.2,
                              ease: "easeInOut",
                            }
                      }
                    />
                    {/* Outer ring 3 */}
                    <motion.div
                      className={`absolute inset-0 rounded-full -m-3 ${
                        voiceState === "listening"
                          ? "bg-green-500/30"
                          : voiceState === "thinking"
                            ? "bg-amber-500/30"
                            : "bg-blue-500/30"
                      }`}
                      animate={
                        voiceState === "listening"
                          ? { scale: [1, 1.15, 1], opacity: [0.7, 0.2, 0.7] }
                          : voiceState === "thinking"
                            ? { scale: [1, 1.05, 1] }
                            : { scale: [1, 1.1, 0.98, 1] }
                      }
                      transition={
                        voiceState === "thinking"
                          ? {
                              duration: 0.8,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }
                          : {
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              delay: 0.4,
                              ease: "easeInOut",
                            }
                      }
                    />
                    {/* Center orb */}
                    <motion.div
                      className={`relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl border-2 ${
                        voiceState === "listening"
                          ? "bg-gradient-to-br from-green-400 to-emerald-500 border-green-300 shadow-green-500/50"
                          : voiceState === "thinking"
                            ? "bg-gradient-to-br from-amber-400 to-orange-500 border-amber-300 shadow-amber-500/50"
                            : "bg-gradient-to-br from-blue-400 to-indigo-500 border-blue-300 shadow-blue-500/50"
                      }`}
                      animate={
                        voiceState === "speaking"
                          ? { scale: [1, 1.08, 0.96, 1.04, 1] }
                          : { scale: 1 }
                      }
                      transition={
                        voiceState === "speaking"
                          ? {
                              duration: 1.2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }
                          : {}
                      }
                    >
                      <span className="text-white font-extrabold text-lg tracking-tight leading-none select-none">
                        UM
                      </span>
                    </motion.div>
                  </button>

                  {/* State label */}
                  <motion.div
                    key={voiceState}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-sm font-semibold tracking-wide ${
                      voiceState === "listening"
                        ? "text-green-400"
                        : voiceState === "thinking"
                          ? "text-amber-400"
                          : "text-blue-400"
                    }`}
                  >
                    {voiceState === "listening" && "🎙️ Listening..."}
                    {voiceState === "thinking" && "💭 Thinking..."}
                    {voiceState === "speaking" && "🔊 Speaking..."}
                  </motion.div>

                  {/* Transcript / response */}
                  <AnimatePresence mode="wait">
                    {(voiceLiveTranscript ||
                      (voiceLastResponse && voiceState === "speaking")) && (
                      <motion.div
                        key={
                          voiceState === "speaking" ? "response" : "transcript"
                        }
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={`max-w-xs text-center text-sm leading-relaxed px-4 py-3 rounded-2xl ${
                          voiceState === "speaking"
                            ? "bg-blue-500/10 text-blue-100 border border-blue-500/20"
                            : "bg-zinc-800/80 text-zinc-300 border border-zinc-700"
                        }`}
                      >
                        {voiceState === "speaking"
                          ? voiceLastResponse
                          : voiceLiveTranscript}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Interrupt hint */}
                  {voiceState === "speaking" && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-zinc-600 text-xs"
                    >
                      Tap orb to interrupt
                    </motion.p>
                  )}
                </div>

                {/* End voice chat button */}
                <button
                  type="button"
                  onClick={exitVoiceMode}
                  data-ocid="um_chat.close_button"
                  className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800 hover:bg-rose-500/20 border border-zinc-700 hover:border-rose-500/40 text-zinc-400 hover:text-rose-400 transition-all text-sm font-medium"
                >
                  <PhoneOff className="w-4 h-4" />
                  End Voice Chat
                </button>
              </div>
            )}

            {!voiceMode && (
              <>
                {/* Language Picker */}
                <div className="px-3 pt-2 pb-1 border-b border-zinc-700/40 bg-zinc-900/80 space-y-1">
                  <div className="flex items-center gap-1 text-zinc-500 text-[10px] uppercase tracking-widest mb-1">
                    <Globe className="w-3 h-3" /> Language
                  </div>
                  {REGION_GROUPS.map((group) => (
                    <div key={group.label} className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500 whitespace-nowrap font-semibold shrink-0 w-14">
                        {group.label}
                      </span>
                      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none flex-1">
                        {group.keys.map((key) => {
                          const l = LANG_MAP[key];
                          if (!l) return null;
                          return (
                            <button
                              key={l.key}
                              type="button"
                              onClick={() => switchLanguage(l.key)}
                              data-ocid="um_chat.toggle"
                              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                                lang === l.key
                                  ? "bg-amber-500 text-zinc-900 shadow-md shadow-amber-500/30"
                                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 border border-zinc-700"
                              }`}
                            >
                              <span>{l.flag}</span>
                              <span>{l.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Messages */}
                <ScrollArea className="h-64 px-4 py-3">
                  <div className="flex flex-col gap-3">
                    <AnimatePresence initial={false}>
                      {messages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col"
                        >
                          <div
                            className={`flex gap-2 ${
                              msg.role === "user"
                                ? "justify-end"
                                : "justify-start"
                            }`}
                          >
                            {msg.role === "um" && (
                              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0 mt-0.5 border border-amber-300">
                                <span className="text-zinc-900 font-extrabold text-[9px] leading-none">
                                  UM
                                </span>
                              </div>
                            )}
                            <div
                              className={`max-w-[80%] flex flex-col gap-2 ${
                                msg.role === "user"
                                  ? "items-end"
                                  : "items-start"
                              }`}
                            >
                              <div
                                className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                  msg.role === "user"
                                    ? "bg-amber-500 text-zinc-900 font-medium rounded-br-sm"
                                    : "bg-zinc-800 text-zinc-100 rounded-bl-sm border border-zinc-700"
                                }`}
                              >
                                {msg.text}
                              </div>
                              {msg.items && msg.items.length > 0 && (
                                <div className="flex flex-col gap-2 w-full">
                                  {msg.items.map((item, idx) => (
                                    <div
                                      key={`${msg.id}-${idx}`}
                                      className="rounded-xl border border-zinc-700 bg-zinc-800/80 overflow-hidden"
                                    >
                                      {item.prompt && (
                                        <div className="px-3 py-2 bg-zinc-700/50 text-zinc-400 text-xs border-b border-zinc-700">
                                          <span className="text-zinc-500 uppercase tracking-wide text-[10px] font-semibold mr-1">
                                            They said:
                                          </span>
                                          {item.prompt}
                                        </div>
                                      )}
                                      <div className="px-3 py-2 text-amber-300 text-sm font-medium">
                                        {item.prompt && (
                                          <span className="text-zinc-500 uppercase tracking-wide text-[10px] font-semibold mr-1">
                                            You say:
                                          </span>
                                        )}
                                        {item.reply}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Star rating below UM messages */}
                          {msg.role === "um" && (
                            <StarRating
                              messageId={msg.id}
                              ratings={ratings}
                              onRate={handleRate}
                              onSpeak={() => speakText(msg.text)}
                            />
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Typing indicator */}
                    <AnimatePresence>
                      {isTyping && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15 }}
                        >
                          <TypingIndicator />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div ref={bottomRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="flex flex-col gap-1 px-4 py-3 border-t border-zinc-700/60 bg-zinc-900">
                  {input.length >= 400 && (
                    <p
                      className={`text-xs text-right pr-1 ${input.length >= MAX_INPUT ? "text-rose-400 font-semibold" : "text-zinc-400"}`}
                    >
                      {input.length}/{MAX_INPUT}
                    </p>
                  )}
                  {rateLimitCountdown > 0 && (
                    <p className="text-xs text-amber-400 px-1 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                      ⏳ Rate limit reached. Try again in {rateLimitCountdown}s
                    </p>
                  )}
                  {securityWarning && (
                    <p className="text-xs text-rose-400 px-1 py-0.5 rounded bg-rose-400/10 border border-rose-400/20">
                      ⚠️ {securityWarning}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <Input
                      ref={inputRef}
                      value={input}
                      onChange={(e) =>
                        setInput(
                          e.target.value
                            .replace(/[<>`]/g, "")
                            .slice(0, MAX_INPUT),
                        )
                      }
                      onKeyDown={handleKey}
                      placeholder={
                        lang === "english"
                          ? "Ask about flirting, savage replies..."
                          : "Type your question..."
                      }
                      data-ocid="um_chat.input"
                      disabled={isTyping}
                      className="flex-1 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-amber-400 focus:ring-amber-400/20 rounded-xl disabled:opacity-60"
                    />
                    {/* Voice mode button */}
                    {isSpeechSupported && (
                      <Button
                        type="button"
                        onClick={enterVoiceMode}
                        disabled={isTyping}
                        data-ocid="um_chat.voice_mode_button"
                        title="Voice chat mode (ChatGPT-style)"
                        className="px-3 rounded-xl shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/30 disabled:opacity-50"
                      >
                        <Headphones className="w-4 h-4" />
                      </Button>
                    )}
                    {/* Mic button */}
                    <div
                      title={
                        !isSpeechSupported
                          ? "Not supported in this browser"
                          : ""
                      }
                    >
                      <Button
                        type="button"
                        onClick={isListening ? stopListening : startListening}
                        disabled={!isSpeechSupported || isTyping}
                        data-ocid="um_chat.button"
                        className={`px-3 rounded-xl shrink-0 transition-all ${
                          isListening
                            ? "bg-rose-500 hover:bg-rose-400 text-white shadow-lg shadow-rose-500/40 animate-pulse"
                            : isSpeechSupported
                              ? "bg-zinc-700 hover:bg-zinc-600 text-zinc-300"
                              : "bg-zinc-800 text-zinc-600 cursor-not-allowed opacity-50"
                        }`}
                      >
                        {isListening ? (
                          <MicOff className="w-4 h-4" />
                        ) : (
                          <Mic className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <Button
                      type="button"
                      onClick={sendMessage}
                      disabled={
                        !input.trim() || isTyping || input.length > MAX_INPUT
                      }
                      data-ocid="um_chat.submit_button"
                      className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-3 rounded-xl shrink-0 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
