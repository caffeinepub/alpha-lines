export type SavageCategory =
  | "comebacks"
  | "roasts"
  | "shutdowns"
  | "confidence"
  | "cold";

export interface SavageEntry {
  prompt: string;
  reply: string;
}

export const savageMeta: Record<
  SavageCategory,
  { label: string; emoji: string; color: string }
> = {
  comebacks: {
    label: "Comebacks",
    emoji: "🔥",
    color:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  },
  roasts: {
    label: "Roasts",
    emoji: "💀",
    color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  },
  shutdowns: {
    label: "Shutdowns",
    emoji: "🧊",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  },
  confidence: {
    label: "Confidence",
    emoji: "👑",
    color:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  },
  cold: {
    label: "Ice Cold",
    emoji: "❄️",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  },
};

export const savageData: Record<SavageCategory, SavageEntry[]> = {
  comebacks: [
    {
      prompt: "You think you're so smart, don't you?",
      reply: "I don't think it. I know it.",
    },
    {
      prompt: "Nobody likes you here.",
      reply: "Good. I didn't come here to collect fans.",
    },
    {
      prompt: "You always mess everything up.",
      reply: "At least I try. You just watch.",
    },
    {
      prompt: "You're so full of yourself.",
      reply: "Better full of myself than empty like you.",
    },
    {
      prompt: "Do you even hear yourself when you talk?",
      reply: "Yes. It's the only voice worth listening to right now.",
    },
    {
      prompt: "You got lucky, that's all.",
      reply: "Funny — luck keeps choosing me over you.",
    },
    {
      prompt: "You're not that special.",
      reply: "And yet here you are, still talking about me.",
    },
    {
      prompt: "I've seen better work from a child.",
      reply: "Then get a child to do your job too.",
    },
    {
      prompt: "You don't know what you're doing.",
      reply: "I know exactly what I'm doing. That's what bothers you.",
    },
    {
      prompt: "You're so sensitive.",
      reply: "You'd call it sensitivity. I call it standards.",
    },
    {
      prompt: "Stop acting like you're better than everyone.",
      reply: "I'm not acting.",
    },
    { prompt: "You talk too much.", reply: "And you contribute too little." },
    {
      prompt: "Why do you always have to be right?",
      reply: "I don't always have to be. I just usually am.",
    },
    {
      prompt: "You're so immature.",
      reply: "And yet I'm the one you can't stop thinking about.",
    },
    {
      prompt: "You'll never be as good as [someone else].",
      reply: "I'm not trying to be them. They should try to be me.",
    },
    {
      prompt: "You got where you are because of connections.",
      reply: "And you got nowhere with none.",
    },
    {
      prompt: "You think you're funny but you're not.",
      reply: "You're laughing though.",
    },
    {
      prompt: "You're always the center of attention.",
      reply: "Only because people actually want to hear what I have to say.",
    },
    {
      prompt: "Nobody asked for your opinion.",
      reply: "I gave it free of charge. You're welcome.",
    },
    { prompt: "You're too proud.", reply: "I earned every bit of it." },
    { prompt: "You think you can do anything.", reply: "Most things, yes." },
    {
      prompt: "You're arrogant.",
      reply: "There's a difference between arrogance and accuracy.",
    },
    {
      prompt: "I've met smarter rocks.",
      reply: "And I've met duller people than you. They were more interesting.",
    },
    {
      prompt: "You don't deserve what you have.",
      reply: "Tell that to the effort I put in.",
    },
    {
      prompt: "You're way out of your league.",
      reply: "Then why are you still trying to compete with me?",
    },
    {
      prompt: "You always think you're right.",
      reply: "And I'm usually proved correct, so here we are.",
    },
    {
      prompt: "Stop showing off.",
      reply: "I'm not showing off. This is just how I operate.",
    },
    {
      prompt: "Who do you think you are?",
      reply: "Someone you clearly can't stop thinking about.",
    },
    {
      prompt: "You're not even that good at it.",
      reply: "Good enough that you noticed.",
    },
    {
      prompt: "You got promoted because you flatter people.",
      reply: "I got promoted because I deliver results. Big difference.",
    },
  ],
  roasts: [
    {
      prompt: "You look tired today.",
      reply: "I look like this effortlessly. Imagine how I'd look if I tried.",
    },
    {
      prompt: "That outfit is... interesting.",
      reply: "At least I put thought into mine.",
    },
    {
      prompt: "You've gained some weight, haven't you?",
      reply: "And you've lost some manners, haven't you?",
    },
    {
      prompt: "You look older lately.",
      reply: "That's what living with purpose does.",
    },
    {
      prompt: "Your hair looks messy.",
      reply: "It's called effortless. Google it.",
    },
    {
      prompt: "You're not as good-looking as you think.",
      reply: "And you're not as bold as you're pretending right now.",
    },
    {
      prompt: "You dress like you don't care.",
      reply: "I dress for myself. Not for your approval.",
    },
    {
      prompt: "You're kind of average-looking.",
      reply: "Average people don't make you this nervous.",
    },
    { prompt: "Your voice is so annoying.", reply: "Yet you keep listening." },
    {
      prompt: "You walk around like you own the place.",
      reply: "Confidence. Look it up.",
    },
    {
      prompt: "You're always so serious.",
      reply: "I take myself seriously. You should try it.",
    },
    {
      prompt: "You're not funny.",
      reply: "Tell that to everyone laughing right now.",
    },
    {
      prompt: "You think you're good-looking but you're not.",
      reply: "My mirror disagrees. And so does everyone else.",
    },
    {
      prompt: "Your personality is too much.",
      reply: "Too much for small minds, yes.",
    },
    {
      prompt: "You're trying too hard.",
      reply: "Effort looks like trying too hard to people who don't bother.",
    },
    {
      prompt: "Your taste is tacky.",
      reply: "My taste just isn't for everyone. That's kind of the point.",
    },
    {
      prompt: "You're so basic.",
      reply: "Basic people don't make you this bothered.",
    },
    {
      prompt: "You're always doing the most.",
      reply: "The most tends to get the best results.",
    },
    {
      prompt: "You remind me of someone nobody likes.",
      reply: "Then that person has been living rent-free in your head.",
    },
    {
      prompt: "You're kind of a try-hard.",
      reply: "You'd prefer I half-ass everything like you?",
    },
    {
      prompt: "You're too intense.",
      reply: "You're just not used to being around focused people.",
    },
    {
      prompt: "Nobody actually respects you.",
      reply: "That's odd — they don't talk about you like this.",
    },
    {
      prompt: "Your vibe is off.",
      reply: "Your radar needs recalibrating then.",
    },
    {
      prompt: "You're not as cool as you act.",
      reply: "Cool isn't an act for me.",
    },
    {
      prompt: "You're overrated.",
      reply: "Overrated by whom? The people who keep talking about me?",
    },
    {
      prompt: "You're kind of awkward.",
      reply: "And you're kind of forgettable, but I didn't say anything.",
    },
    {
      prompt: "I've seen better at open mic nights.",
      reply: "Then keep attending. Maybe the bar will raise.",
    },
    {
      prompt: "You take yourself too seriously.",
      reply: "If I don't, why would anyone else?",
    },
    { prompt: "You're not impressive.", reply: "Not to you. That's fine." },
    {
      prompt: "Your attitude stinks.",
      reply: "Good attitude, wrong audience.",
    },
  ],
  shutdowns: [
    {
      prompt: "I'm just saying, you should listen to me on this.",
      reply: "I'll consider it. I won't act on it.",
    },
    {
      prompt: "You always do this wrong.",
      reply: "Show me your way and we'll compare results.",
    },
    {
      prompt: "You need to change.",
      reply: "I'll change when I decide to. Not when you decide for me.",
    },
    {
      prompt: "You're being difficult.",
      reply: "I'm being clear. There's a difference.",
    },
    {
      prompt: "Why can't you just agree for once?",
      reply: "Because agreeing just to agree doesn't help either of us.",
    },
    {
      prompt: "You're so stubborn.",
      reply:
        "I call it being certain. You call it stubborn when you can't win.",
    },
    {
      prompt: "Everyone agrees with me on this, not you.",
      reply: "Then they can handle it without me.",
    },
    {
      prompt: "You're making this harder than it needs to be.",
      reply: "I'm making it as exact as it needs to be.",
    },
    {
      prompt: "Just drop it already.",
      reply: "I will — once it's resolved properly.",
    },
    {
      prompt: "You're always creating problems.",
      reply: "I'm identifying them. That's not the same thing.",
    },
    {
      prompt: "You should be more grateful.",
      reply: "I show gratitude where it's earned.",
    },
    {
      prompt: "You think you know better than everyone.",
      reply: "In some areas, yes.",
    },
    {
      prompt: "Why are you always so negative?",
      reply: "I'm realistic. That reads as negative to optimistic people.",
    },
    {
      prompt: "Can you just let it go?",
      reply: "When it stops mattering, I will.",
    },
    {
      prompt: "You're overcomplicating things.",
      reply: "You're oversimplifying them.",
    },
    {
      prompt: "Stop making everything about you.",
      reply: "I'm making my part about me. That's how it works.",
    },
    {
      prompt: "You need to calm down.",
      reply: "I am calm. Don't mistake control for passivity.",
    },
    { prompt: "Nobody wants to hear this.", reply: "The right people do." },
    {
      prompt: "You're being dramatic.",
      reply: "I'm being accurate. Read the room.",
    },
    {
      prompt: "Why do you always push back?",
      reply: "Because unchallenged assumptions make bad decisions.",
    },
    {
      prompt: "You're not helping.",
      reply: "I'm helping correctly. Not quickly.",
    },
    {
      prompt: "Can you just say yes for once?",
      reply: "Yes — when I mean it.",
    },
    {
      prompt: "You're impossible to work with.",
      reply: "You mean I have standards. Yes.",
    },
    {
      prompt: "You always have to have the last word.",
      reply: "Only when the last word is right.",
    },
    {
      prompt: "Why can't you just trust people?",
      reply: "I trust proven ones. That's not distrust — that's wisdom.",
    },
    {
      prompt: "You're exhausting.",
      reply: "Depth can feel that way to shallow waters.",
    },
    {
      prompt: "Just do what you're told.",
      reply: "When what I'm told makes sense, I do.",
    },
    {
      prompt: "Stop questioning everything.",
      reply: "Stop expecting blind compliance.",
    },
    {
      prompt: "You make everything complicated.",
      reply: "I make everything correct. Those aren't the same.",
    },
    {
      prompt: "You're not a team player.",
      reply: "I'm a results player. Teams that produce results love me.",
    },
  ],
  confidence: [
    { prompt: "You're not good enough for this.", reply: "Watch me be." },
    { prompt: "You don't belong here.", reply: "I'm here. That settles it." },
    {
      prompt: "You'll fail.",
      reply: "Then I'll fail forward. Either way I'm moving.",
    },
    { prompt: "You can't pull that off.", reply: "Already am." },
    {
      prompt: "That's too ambitious for someone like you.",
      reply: "Ambition doesn't check your permission slip.",
    },
    {
      prompt: "People like you don't make it.",
      reply: "Then I'll be the first.",
    },
    {
      prompt: "You're too young/old for this.",
      reply: "My results don't have an age limit.",
    },
    {
      prompt: "You're dreaming too big.",
      reply: "Small dreams got us nothing worth remembering.",
    },
    {
      prompt: "You don't have the experience.",
      reply: "I have the drive. Experience comes from doing it.",
    },
    {
      prompt: "You're setting yourself up to be embarrassed.",
      reply: "Or setting myself up to succeed. We'll see.",
    },
    {
      prompt: "You're not ready.",
      reply: "I'll be ready when I get there. Getting there is the point.",
    },
    {
      prompt: "Give it up. You're not cut out for this.",
      reply: "I'll be the judge of that.",
    },
    {
      prompt: "Why even try?",
      reply: "Because not trying guarantees the result you're predicting.",
    },
    {
      prompt: "You'll embarrass yourself.",
      reply: "Good. Embarrassment means I took a shot.",
    },
    {
      prompt: "That's a long shot.",
      reply: "Long shots land when you aim right.",
    },
    {
      prompt: "Who told you that you could do this?",
      reply: "No one had to. That's the point.",
    },
    {
      prompt: "You're naive to think you can do this.",
      reply: "Naivety and courage look the same from the outside.",
    },
    {
      prompt: "You're out of your depth.",
      reply: "Then I'll learn to swim deeper.",
    },
    { prompt: "This isn't meant for people like you.", reply: "It is now." },
    {
      prompt: "You're too confident for your own good.",
      reply: "I'd rather have too much than not enough.",
    },
    {
      prompt: "Stop believing in yourself so much.",
      reply: "If I don't, who will?",
    },
    {
      prompt: "Realistically, you can't do this.",
      reply: "Realism is just someone else's limitation on you.",
    },
    {
      prompt: "You should be more humble.",
      reply:
        "Humility is knowing where you stand. I know exactly where I stand.",
    },
    {
      prompt: "You're delusional.",
      reply: "Every visionary was called that first.",
    },
    {
      prompt: "You got lucky and you know it.",
      reply: "Luck rewards the prepared. I was prepared.",
    },
    { prompt: "Stop acting so confident.", reply: "This isn't an act." },
    {
      prompt: "You think too highly of yourself.",
      reply: "I think accurately of myself. That might feel high to you.",
    },
    { prompt: "Your ego is massive.", reply: "My results back it up." },
    {
      prompt: "You're setting unrealistic expectations.",
      reply: "I'm setting high ones. There's a difference.",
    },
    {
      prompt: "You'll never be that good.",
      reply: "That word 'never' is doing a lot of heavy lifting right now.",
    },
  ],
  cold: [
    {
      prompt: "We need to talk. You've been acting weird.",
      reply: "I've been fine. What you're reading as weird is just distance.",
    },
    {
      prompt: "Why are you so cold lately?",
      reply: "I'm just focused. Not everything is about you.",
    },
    { prompt: "You've changed.", reply: "Yes. Intentionally." },
    {
      prompt: "I thought we were friends.",
      reply: "Friendships require consistency from both sides.",
    },
    {
      prompt: "You don't care about anyone but yourself.",
      reply: "I care deeply — about people who earn it.",
    },
    {
      prompt: "Why won't you open up?",
      reply: "Because not everyone deserves access.",
    },
    {
      prompt: "You're so emotionally unavailable.",
      reply: "I'm selective. That's not unavailability.",
    },
    {
      prompt: "You act like you don't need anyone.",
      reply: "I want people in my life. I don't need them there.",
    },
    {
      prompt: "You never apologize.",
      reply: "I apologize when I'm wrong. I haven't been wrong here.",
    },
    {
      prompt: "You're so distant.",
      reply: "I've created space. Use it wisely.",
    },
    {
      prompt: "You never text back fast.",
      reply: "I reply when I have something worth saying.",
    },
    {
      prompt: "You don't seem to care that this is hurting me.",
      reply:
        "I notice. I'm just not going to change the boundary because of it.",
    },
    {
      prompt: "You act superior to everyone.",
      reply: "I act like myself. Make of that what you will.",
    },
    {
      prompt: "You think emotions are weakness.",
      reply: "I think uncontrolled emotions are. There's a difference.",
    },
    {
      prompt: "You never let anyone in.",
      reply: "I let the right people in. The door just has a high standard.",
    },
    {
      prompt: "Why are you always so unbothered?",
      reply: "Because most things aren't worth being bothered by.",
    },
    {
      prompt: "You make people feel like they're not enough.",
      reply: "That's their relationship with themselves, not me.",
    },
    { prompt: "You're unreadable.", reply: "Good. I prefer it that way." },
    {
      prompt: "You treat people like they're disposable.",
      reply: "I treat people exactly the way they treat me. Consistently.",
    },
    {
      prompt: "You never show appreciation.",
      reply: "I show it through actions. Not words on demand.",
    },
    {
      prompt: "You don't let people close.",
      reply: "I let people close who've earned it. Different thing.",
    },
    { prompt: "You're hard to read.", reply: "Most books worth reading are." },
    {
      prompt: "You never say sorry first.",
      reply: "I say sorry when it's mine to say.",
    },
    { prompt: "You act like nothing fazes you.", reply: "Very little does." },
    {
      prompt: "Why don't you react when people try to provoke you?",
      reply: "Because reacting is what they want. I don't give out free wins.",
    },
    {
      prompt: "You're so passive-aggressive.",
      reply: "I'm neither passive nor aggressive. I'm precise.",
    },
    {
      prompt: "You make people feel invisible.",
      reply: "Some people should feel that way around me.",
    },
    { prompt: "You never chase anyone.", reply: "Correct." },
    {
      prompt: "Why are you always so composed?",
      reply: "Because falling apart never solved anything.",
    },
    {
      prompt: "You're ruthless.",
      reply:
        "I'm honest. That's what ruthless looks like to people used to being told what they want to hear.",
    },
  ],
};
