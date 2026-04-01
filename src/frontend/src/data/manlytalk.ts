export type ManlyCategory =
  | "school"
  | "office"
  | "meeting"
  | "date"
  | "gym"
  | "street"
  | "family"
  | "conflict";

export interface ManlyEntry {
  prompt: string;
  reply: string;
}

export const manlyMeta: Record<
  ManlyCategory,
  { label: string; emoji: string; color: string }
> = {
  school: {
    label: "At School",
    emoji: "📚",
    color:
      "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  },
  office: {
    label: "At Office",
    emoji: "💼",
    color:
      "bg-slate-100 text-slate-700 dark:bg-slate-800/40 dark:text-slate-300",
  },
  meeting: {
    label: "In a Meeting",
    emoji: "🗣️",
    color:
      "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  },
  date: {
    label: "On a Date",
    emoji: "🍷",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  },
  gym: {
    label: "At the Gym",
    emoji: "💪",
    color:
      "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  },
  street: {
    label: "On the Street",
    emoji: "🚶",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  },
  family: {
    label: "With Family",
    emoji: "🏡",
    color: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  },
  conflict: {
    label: "In Conflict",
    emoji: "⚔️",
    color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  },
};

export const manlyData: Record<ManlyCategory, ManlyEntry[]> = {
  school: [
    {
      prompt: "Teacher: 'Why didn't you do your homework?'",
      reply: "I ran out of time but I'll have it done by tomorrow morning.",
    },
    {
      prompt: "Classmate: 'You think you're smarter than everyone?'",
      reply: "I focus on being better than yesterday's version of me.",
    },
    {
      prompt: "Teacher: 'Can you explain your answer to the class?'",
      reply:
        "Sure. Here's my reasoning — [stand up and explain clearly without apology].",
    },
    {
      prompt: "Bully: 'Who do you think you are?'",
      reply: "Someone you haven't figured out yet.",
    },
    {
      prompt: "Friend: 'You study too much. Come hang out.'",
      reply:
        "I'll be there after I finish this. My goals don't move for plans.",
    },
    {
      prompt: "Teacher: 'You failed the test. What happened?'",
      reply:
        "I underestimated this section. I'm going over it tonight and I'll do better next time.",
    },
    {
      prompt: "Classmate: 'Why do you always sit alone?'",
      reply: "I don't need noise to feel comfortable.",
    },
    {
      prompt: "Teacher: 'Why are you late?'",
      reply: "Traffic was bad. It won't happen again.",
    },
    {
      prompt: "Someone: 'You're such a nerd.'",
      reply: "And? Nerds tend to be the most interesting people in the room.",
    },
    {
      prompt: "Group project teammate: 'You're not pulling your weight.'",
      reply: "Tell me what you need from me and I'll deliver.",
    },
    {
      prompt: "Classmate: 'You're trying too hard to impress the teacher.'",
      reply: "I'm not trying to impress anyone. I'm trying to learn.",
    },
    {
      prompt: "Principal: 'Do you have anything to say for yourself?'",
      reply: "Yes — here's exactly what happened from my side.",
    },
    {
      prompt:
        "Peer: 'You think you're better than us because you get good grades?'",
      reply: "No. I just take different things seriously.",
    },
    {
      prompt: "Teacher: 'Stop talking in class.'",
      reply: "You're right. My apologies.",
    },
    {
      prompt: "Classmate: 'Why won't you cheat? Everyone does it.'",
      reply: "Because I want to actually know this stuff.",
    },
    {
      prompt: "Rival: 'I'm going to beat your score this semester.'",
      reply: "Let's both do our best then.",
    },
    {
      prompt: "Teacher: 'I don't think you put effort into this.'",
      reply:
        "I can see how it reads that way. Let me show you the work behind it.",
    },
    {
      prompt: "Friend: 'You're being antisocial lately.'",
      reply: "I'm focusing. I'll come up for air when the time is right.",
    },
    {
      prompt: "Classmate: 'You only got that role because teacher likes you.'",
      reply: "Believe what you want. I know how I got here.",
    },
    {
      prompt: "Someone dares you to do something stupid in class.",
      reply: "Not interested. I pick my moments more carefully than that.",
    },
    {
      prompt: "Teacher: 'Your presentation lacked confidence.'",
      reply: "Noted. I'll work on delivery before the next one.",
    },
    {
      prompt:
        "Peer: 'You're so quiet in discussions. Don't you have opinions?'",
      reply: "I speak when I have something worth saying.",
    },
    {
      prompt: "Someone copies your work without asking.",
      reply: "We need to talk about that. What you did puts us both at risk.",
    },
    {
      prompt: "Classmate: 'You're going to fail the finals.'",
      reply: "And your prediction is based on what exactly?",
    },
    {
      prompt: "Teacher singles you out unfairly in front of the class.",
      reply: "With respect, I'd prefer to address this after class.",
    },
    {
      prompt: "Friend: 'Why are you so serious all the time?'",
      reply: "I have goals. Serious is how you reach them.",
    },
    {
      prompt: "Bully blocks your path in the hallway.",
      reply: "Move aside. I have somewhere to be.",
    },
    { prompt: "Classmate: 'You got accepted? You?'", reply: "Yes. Me." },
    {
      prompt: "Teacher: 'I expected more from you.'",
      reply: "That's fair. I expected more from myself too. I'll fix it.",
    },
    {
      prompt: "Peer pressures you to skip class.",
      reply: "Not today. I'll catch you after.",
    },
  ],
  office: [
    {
      prompt: "Boss: 'This report is not up to standard.'",
      reply:
        "I hear you. I'll have a revised version on your desk by end of day.",
    },
    {
      prompt: "Coworker: 'You got promoted because you flatter the boss.'",
      reply:
        "I got promoted because I deliver results. The two are very different.",
    },
    {
      prompt: "Manager: 'Why did this take so long?'",
      reply:
        "There were complications I should have flagged earlier. Here's where we are now and how I'll prevent it going forward.",
    },
    {
      prompt: "Colleague: 'You think you're better than everyone here.'",
      reply:
        "I think about my own work. That tends to look like something to people watching.",
    },
    {
      prompt: "Boss: 'You missed the deadline.'",
      reply:
        "You're right. I underestimated the scope. Here's the plan to close it out.",
    },
    {
      prompt: "Coworker undermines your idea in front of the team.",
      reply: "Let's hear both approaches and compare them on results.",
    },
    {
      prompt: "HR: 'A complaint was raised about your behavior.'",
      reply: "I'd like to hear the specifics so I can respond properly.",
    },
    {
      prompt: "Boss: 'You're not a team player.'",
      reply:
        "I'd like to understand where that's coming from so I can address it directly.",
    },
    {
      prompt:
        "Colleague: 'Why do you always work late? Are you trying to show off?'",
      reply: "I work until the work is done. That's it.",
    },
    {
      prompt: "Coworker takes credit for your work in a meeting.",
      reply:
        "I actually led that project. Happy to walk everyone through the details.",
    },
    {
      prompt: "Boss: 'I'm not sure you're ready for more responsibility.'",
      reply:
        "What would ready look like to you? I'd like to work toward it specifically.",
    },
    {
      prompt: "Client: 'This isn't what I asked for.'",
      reply: "You're right — let me clarify the brief and we'll get it right.",
    },
    {
      prompt: "Coworker: 'Stop trying to change how things are done here.'",
      reply:
        "If a better way exists, we should try it. That's not change for its own sake.",
    },
    {
      prompt: "Boss publicly criticizes your work.",
      reply:
        "Noted. I'll fix the specific issues you raised and brief you on the changes.",
    },
    {
      prompt: "Colleague: 'You're always so intense about work.'",
      reply: "I take what I do seriously. That's not going to change.",
    },
    {
      prompt: "Someone steals your idea and presents it as theirs.",
      reply:
        "That was actually my idea — I can walk through the original proposal if needed.",
    },
    {
      prompt:
        "Boss: 'Everyone else on the team agrees with me — why don't you?'",
      reply:
        "Because I think there's a problem with this approach that needs addressing before we proceed.",
    },
    {
      prompt: "Colleague: 'You're not as experienced as you act.'",
      reply: "Experience is earned. I'm building it every day.",
    },
    {
      prompt: "Boss assigns you someone else's work without explanation.",
      reply:
        "I can take this on. Can you help me understand the priority level?",
    },
    {
      prompt: "Coworker: 'Why are you always so quiet in meetings?'",
      reply: "I observe before I speak. When I do speak, I make it count.",
    },
    {
      prompt: "Boss gives negative feedback publicly.",
      reply:
        "Thank you for the feedback. I'll address these points and follow up with you directly.",
    },
    {
      prompt: "Colleague: 'You don't have to be so formal all the time.'",
      reply: "I respect this space. Professionalism is how I show that.",
    },
    {
      prompt: "Boss: 'You need to be more flexible.'",
      reply: "Tell me where you'd like to see more flexibility and I'll adapt.",
    },
    {
      prompt: "Coworker gossips about you behind your back.",
      reply: "If there's an issue with me, I'd prefer to hear it directly.",
    },
    {
      prompt: "Client is rude and dismissive during a call.",
      reply: "Let's focus on what you need and how I can deliver it.",
    },
    {
      prompt: "Boss: 'Your attitude is a problem.'",
      reply:
        "I'd like to understand the specific behavior so I can address it clearly.",
    },
    {
      prompt: "Coworker: 'You think your ideas are always the best.'",
      reply:
        "I defend ideas I believe in. I'm also happy to be proven wrong by results.",
    },
    {
      prompt: "Boss threatens to give your project to someone else.",
      reply:
        "Before that happens, let me show you where I am and how I'll close the gap.",
    },
    {
      prompt: "Colleague: 'You don't belong at this level yet.'",
      reply: "I'm here. We'll see how it goes.",
    },
    {
      prompt: "Passed over for promotion without explanation.",
      reply:
        "Can we schedule time to discuss what would make me the stronger candidate next round?",
    },
  ],
  meeting: [
    {
      prompt: "Someone interrupts you mid-sentence.",
      reply: "Let me finish my point — then I'd love to hear yours.",
    },
    {
      prompt:
        "Your idea gets ignored and then praised when someone else repeats it.",
      reply: "That's actually what I proposed earlier — glad it's resonating.",
    },
    {
      prompt: "Senior person says: 'That won't work.'",
      reply:
        "What specific concern do you have? I want to address it directly.",
    },
    {
      prompt: "Someone challenges your data in front of everyone.",
      reply:
        "The data comes from [source]. I can share the full analysis after this.",
    },
    {
      prompt: "Meeting goes off topic and no decisions are made.",
      reply: "Can we bring it back to the key decisions we need to make today?",
    },
    {
      prompt: "You're put on the spot for something you don't know.",
      reply:
        "I don't have that detail now but I'll get you the accurate answer by tomorrow.",
    },
    {
      prompt: "Someone dismisses your proposal without reading it.",
      reply:
        "I'd ask that you review it before deciding. It addresses the concerns you raised.",
    },
    {
      prompt: "Boss asks for your opinion and the room expects a safe answer.",
      reply: "Honestly, I think [your actual view]. Here's why.",
    },
    {
      prompt: "Colleague talks over you in a group discussion.",
      reply: "I hadn't finished — let me complete the thought.",
    },
    {
      prompt: "Someone says: 'You're too junior to weigh in on this.'",
      reply: "My perspective is based on the work, not my title.",
    },
    {
      prompt: "Meeting ends with no clear owner for action items.",
      reply: "Before we close — who owns each item and what's the deadline?",
    },
    {
      prompt: "Someone uses jargon to confuse the room and seem smart.",
      reply:
        "Let's define our terms so everyone's working from the same understanding.",
    },
    {
      prompt: "Your recommendation is watered down by committee.",
      reply:
        "The compromise removes the element that makes it effective. Can we revisit?",
    },
    {
      prompt: "Someone asks a question you've already answered.",
      reply: "As I mentioned earlier — [repeat the key point clearly].",
    },
    {
      prompt: "Senior leader dominates the meeting and shuts others out.",
      reply:
        "I'd like to make sure we hear from the people closest to this problem.",
    },
    {
      prompt: "You're blamed for a team failure in front of everyone.",
      reply:
        "I'd prefer to discuss what went wrong and how to fix it rather than assign blame publicly.",
    },
    {
      prompt: "Client becomes aggressive when you push back.",
      reply:
        "I understand the frustration. Let's focus on what outcome you need and work backwards.",
    },
    {
      prompt: "Colleague presents your strategy as their own.",
      reply:
        "I'd love to add context here — this started from the analysis I shared last week.",
    },
    {
      prompt: "Meeting runs over and people start checking phones.",
      reply:
        "We have three minutes left. Let's confirm the decision and close.",
    },
    {
      prompt: "Your proposal is rejected without a reason given.",
      reply:
        "Can you help me understand what specific concerns drove the decision?",
    },
    {
      prompt: "You're asked to defend a decision you didn't make.",
      reply:
        "I can explain the thinking behind it. The decision was made because [reason].",
    },
    {
      prompt: "Senior person mocks your idea with a joke.",
      reply: "I'd prefer we evaluate it on its merits.",
    },
    {
      prompt: "Colleague tries to sideline you in front of the client.",
      reply: "I'll handle this part — it's my area.",
    },
    {
      prompt: "You're told your presentation was 'fine' with no real feedback.",
      reply: "What would have made it stronger? I want specific input.",
    },
    {
      prompt: "Someone speaks for you in the meeting without asking.",
      reply: "I appreciate that — let me add to what was said directly.",
    },
    {
      prompt: "Meeting ends with contradictory conclusions.",
      reply:
        "Before we go, can we agree on the one action that moves this forward?",
    },
    {
      prompt: "Boss changes direction mid-project in the meeting.",
      reply: "Understood. Can we capture the previous work so nothing is lost?",
    },
    {
      prompt: "You're put on the spot to give a status update unprepared.",
      reply: "We're at [X stage]. The next step is [Y] and it's on track.",
    },
    {
      prompt: "Someone challenges your authority in front of the team.",
      reply:
        "The decision is mine to make here. I've made it. Let's move forward.",
    },
    {
      prompt: "Group disagrees with you unanimously.",
      reply:
        "I hear everyone's concern. I still think this is the right call and here's why.",
    },
  ],
  date: [
    {
      prompt: "She asks: 'Why are you so quiet?'",
      reply:
        "I listen more than I talk. You'll find I say more when it matters.",
    },
    {
      prompt: "She says: 'I've been hurt before. I don't trust easily.'",
      reply:
        "I'm not asking you to trust me yet. I just want to earn the chance to.",
    },
    {
      prompt: "She asks: 'What are you looking for?'",
      reply:
        "Something real. I don't do well with things that don't go anywhere.",
    },
    {
      prompt: "She tests you: 'Impress me.'",
      reply: "I'm not here to impress you. I'm here to see if we click.",
    },
    {
      prompt: "She asks: 'How many girls have you dated?'",
      reply: "A few. I don't keep score. What matters is where I am now.",
    },
    {
      prompt: "She says: 'You're too confident. It's intimidating.'",
      reply:
        "That's just me being comfortable with myself. I'd like you to feel the same.",
    },
    {
      prompt: "She tests you with: 'My ex was better at this.'",
      reply: "I'm not competing with your past. You're here with me now.",
    },
    {
      prompt: "She goes quiet and gives short answers.",
      reply: "You seem somewhere else tonight. Everything okay?",
    },
    {
      prompt: "She asks: 'Do you even like me or are you just bored?'",
      reply:
        "If I were bored I'd be somewhere else. I'm here because I want to be.",
    },
    {
      prompt: "She cancels last minute and expects no reaction.",
      reply: "No problem. Let me know when you're ready to reschedule.",
    },
    {
      prompt: "She says: 'You're different from other guys.'",
      reply: "Good. Other guys didn't work out.",
    },
    {
      prompt: "She asks: 'Would you change anything about yourself for me?'",
      reply:
        "I grow for myself. Not on request. But the right person makes you want to grow.",
    },
    {
      prompt: "She says: 'I'm not easy to deal with.'",
      reply: "I didn't assume you were.",
    },
    {
      prompt: "She's on her phone a lot during the date.",
      reply: "If you'd rather be somewhere else, I won't take it personally.",
    },
    {
      prompt: "She asks: 'What do you even see in me?'",
      reply: "A person worth getting to know properly. That's enough for now.",
    },
    {
      prompt: "She says: 'All men are the same.'",
      reply: "Some are. I'd rather just show you who I am.",
    },
    {
      prompt: "She asks: 'What would you do if I walked away right now?'",
      reply:
        "I'd let you. I don't chase. But I'd be disappointed, because I'm enjoying this.",
    },
    {
      prompt: "She pushes back on paying her half.",
      reply:
        "I've got this one. If you want to get the next one, I'd like that.",
    },
    {
      prompt: "She says: 'You seem like a player.'",
      reply: "I understand why that guard is up. I'm not here to play games.",
    },
    {
      prompt: "She asks: 'What makes you think I'd want a second date?'",
      reply: "Nothing. That's why I'd have to earn it. Do I get the chance?",
    },
    {
      prompt: "She brings up her ex more than once.",
      reply:
        "It sounds like that's still on your mind. I'm in no rush — let's talk about it if you want.",
    },
    {
      prompt: "She says: 'I don't need a man.'",
      reply: "Good. I'm not trying to be needed. I want to be chosen.",
    },
    {
      prompt: "She tests your reaction with: 'I'm seeing other people too.'",
      reply:
        "That's your call. I focus on where I am with someone, not a competition.",
    },
    { prompt: "She says: 'You're not my type.'", reply: "What's your type?" },
    {
      prompt: "She goes cold after a great first date.",
      reply:
        "Hey — it was a good night. If you're interested, I'd like to see you again. If not, no hard feelings.",
    },
    {
      prompt: "She says: 'I need space.'",
      reply: "Take it. I'll be here if you want to pick things back up.",
    },
    {
      prompt: "She asks: 'Are you serious about this or just having fun?'",
      reply: "I'm serious about what's real. Let's see if this is.",
    },
    {
      prompt: "She tries to make you jealous by mentioning another guy.",
      reply: "He sounds interesting. What do you like about tonight?",
    },
    {
      prompt: "She says: 'I don't think this is going anywhere.'",
      reply:
        "I disagree, but I won't convince you. If you change your mind, you know where I am.",
    },
    {
      prompt: "She asks: 'Do you want kids?'",
      reply: "Someday, with the right person. Why — where are you on that?",
    },
  ],
  gym: [
    {
      prompt: "Guy: 'You've been on that machine a while.'",
      reply: "Two more sets. You're welcome to work in with me.",
    },
    {
      prompt: "Someone says: 'You don't look like you lift.'",
      reply: "Results don't care about what you look like.",
    },
    {
      prompt: "Bigger guy: 'You're doing that exercise wrong.'",
      reply: "Show me the correct form — I'm always open to improving.",
    },
    {
      prompt:
        "Someone is unsolicited about your weight: 'You should eat more.'",
      reply: "I'm on a program. Thanks.",
    },
    {
      prompt: "Gym bro: 'That weight is too light for you.'",
      reply: "I'm building the foundation right. Heavy comes later.",
    },
    {
      prompt: "Someone laughs at your workout routine.",
      reply: "I'll check back in with you in six months.",
    },
    {
      prompt: "Trainer: 'You're not pushing hard enough.'",
      reply: "You're right. Push me then.",
    },
    {
      prompt: "Someone hogs equipment and won't share.",
      reply: "How many sets do you have left? I'll time my rest around it.",
    },
    {
      prompt: "Friend: 'You've been skipping leg day.'",
      reply: "Legs are Thursday. I'll send you a video.",
    },
    {
      prompt: "Guy: 'I can bench more than that in my sleep.'",
      reply: "Great. Spot me and show me the form then.",
    },
    {
      prompt: "Stranger: 'You've barely made progress.'",
      reply: "I started six weeks ago. Come back in six months.",
    },
    {
      prompt: "Someone stares at you working out judgmentally.",
      reply: "Mind if I help you with something? Otherwise I'll keep going.",
    },
    {
      prompt: "Someone takes your weight mid-set.",
      reply: "I'm still using those. I'll be done in five.",
    },
    {
      prompt: "Trainer says: 'You're too weak for this program.'",
      reply: "Then I'll build to it. Where do I start?",
    },
    {
      prompt: "Gym bro: 'Cardio is for people who can't lift.'",
      reply: "Heart is the most important muscle. I train all of them.",
    },
    {
      prompt: "Friend doubts your fitness goals.",
      reply: "Your doubt is motivation. Watch.",
    },
    {
      prompt: "Someone tries to give you unsolicited diet advice.",
      reply: "I have a nutritionist. Thanks though.",
    },
    {
      prompt: "Trainer: 'You missed too many sessions. You're falling behind.'",
      reply: "I know. I'm back now and I'm committed.",
    },
    {
      prompt:
        "Someone says: 'Why do you even try? You'll never look like that.'",
      reply:
        "I'm not trying to look like that. I'm trying to be better than I was.",
    },
    {
      prompt: "Guy challenges you to a max lift competition.",
      reply: "I train smart, not for competition. But sure — if you want.",
    },
    {
      prompt: "Stranger: 'That's not how you do that exercise.'",
      reply:
        "I'm following my trainer's program. What's your concern specifically?",
    },
    {
      prompt: "Gym buddy keeps cancelling sessions.",
      reply: "I'll keep going with or without you. No hard feelings.",
    },
    {
      prompt: "Someone disrespects your space and doesn't re-rack weights.",
      reply:
        "Can you put those back when you're done? It's how we keep the space usable.",
    },
    {
      prompt: "Guy: 'You're too skinny/fat to be here.'",
      reply: "Everyone starts somewhere. I started today.",
    },
    {
      prompt: "Trainer: 'You're overtraining. Slow down.'",
      reply: "What does a smarter schedule look like?",
    },
    {
      prompt: "Someone tries to sell you supplements aggressively.",
      reply: "I'm good on that. Thanks.",
    },
    {
      prompt: "Gym bro: 'Machines are for beginners.'",
      reply:
        "Machines build the base. I'll get to free weights when I'm ready.",
    },
    {
      prompt: "Friend: 'Why are you so obsessed with the gym?'",
      reply:
        "Because showing up every day is teaching me more than just fitness.",
    },
    {
      prompt:
        "Someone says: 'You've been at this a year and you still look the same.'",
      reply: "My strength has doubled. You just can't see that.",
    },
    {
      prompt: "Trainer: 'You need to be more coachable.'",
      reply: "Tell me where I'm resisting and I'll address it.",
    },
  ],
  street: [
    { prompt: "Stranger: 'Hey, you got a problem?'", reply: "No. Do you?" },
    {
      prompt: "Someone tries to start trouble with eye contact.",
      reply:
        "[Hold eye contact, don't smile, don't react. Walk on if there's no escalation.]",
    },
    {
      prompt: "Random person disrespects you in public.",
      reply: "Say what you said again so I understand it clearly.",
    },
    {
      prompt: "Group of guys try to intimidate you.",
      reply:
        "[Stay calm, don't raise your voice, don't spread your stance aggressively — just don't fold either.]",
    },
    {
      prompt: "Someone bumps into you and makes it your fault.",
      reply: "We both weren't looking. Move on.",
    },
    {
      prompt: "Stranger insults your appearance.",
      reply: "Thanks for the input.",
    },
    {
      prompt: "Someone tries to scam you with a fake deal.",
      reply: "I'm good. Have a good day.",
    },
    {
      prompt: "Aggressive beggar won't take no for an answer.",
      reply: "I've given you my answer. I won't be changing it.",
    },
    {
      prompt: "Drunk guy picks a fight for no reason.",
      reply: "You don't want this. Walk away.",
    },
    {
      prompt: "Someone yells at you from a car window.",
      reply:
        "[Don't engage. You never win an argument with someone who's already driving away.]",
    },
    {
      prompt: "Stranger: 'What are you staring at?'",
      reply: "Nothing. All good.",
    },
    {
      prompt: "Someone cuts the line and gets aggressive when challenged.",
      reply: "There's a line. I'm asking you to respect it.",
    },
    {
      prompt: "Group mocks your clothes or appearance.",
      reply:
        "[Look at them once, say nothing, and keep moving. Silence lands harder.]",
    },
    { prompt: "Someone blocks your path deliberately.", reply: "Excuse me." },
    {
      prompt: "Stranger challenges you to prove something.",
      reply: "I don't have anything to prove to you.",
    },
    {
      prompt: "Someone gets in your face over nothing.",
      reply: "Step back. I'm not going to do this.",
    },
    {
      prompt: "Guy: 'You think you're tough?'",
      reply: "I'm calm. That's tougher.",
    },
    {
      prompt: "Group tries to pressure you into something.",
      reply: "Not interested.",
    },
    {
      prompt: "Someone follows you and won't stop.",
      reply:
        "[Go to a public place with people. Call someone if needed. Don't confront alone.]",
    },
    {
      prompt: "Stranger disrespects a woman you're with.",
      reply: "Watch your mouth. We're leaving.",
    },
    {
      prompt: "Someone tries to rob you.",
      reply: "[Compliance if armed. Your life over your wallet, always.]",
    },
    {
      prompt: "Neighbor confronts you aggressively about noise.",
      reply: "I hear you. I'll keep it down.",
    },
    {
      prompt: "Someone insults your city/country.",
      reply: "That's your opinion. I'm not here to argue geography.",
    },
    {
      prompt: "Stranger tries to drag you into their conflict.",
      reply: "This isn't my situation. I'm out.",
    },
    {
      prompt: "Aggressive driver confronts you after a traffic issue.",
      reply: "We both need to move. Have a good day.",
    },
    {
      prompt: "Group starts heckling you for fun.",
      reply:
        "[Don't engage. Eye contact, no smile, move on. Don't perform for them.]",
    },
    {
      prompt: "Someone tells you to smile.",
      reply: "I smile when I feel like it.",
    },
    {
      prompt: "Stranger questions your right to be somewhere.",
      reply: "I'm here because I choose to be.",
    },
    {
      prompt: "Person tries to embarrass you in front of a crowd.",
      reply:
        "[Don't react emotionally. The crowd respects composure more than volume.]",
    },
    {
      prompt: "Old man tries to lecture you publicly.",
      reply: "I appreciate the advice. Take care.",
    },
  ],
  family: [
    {
      prompt: "Parent: 'When are you getting married?'",
      reply: "When I find the right person. I'm not rushing that.",
    },
    {
      prompt: "Relative: 'You should have a real job by now.'",
      reply: "I'm building something. It takes the time it takes.",
    },
    {
      prompt: "Parent: 'Your cousin earns more than you.'",
      reply: "I'm on my own path. I'm not competing with anyone in the family.",
    },
    {
      prompt:
        "Sibling: 'You think you're better than us because you left home?'",
      reply:
        "I left to grow. Not to be better than you. There's no competition here.",
    },
    {
      prompt: "Parent: 'You never listen to us.'",
      reply: "I hear you. Sometimes I make different choices, but I hear you.",
    },
    {
      prompt: "Relative: 'When are you having kids?'",
      reply:
        "That's between me and my partner. Not something I'll be discussing today.",
    },
    {
      prompt:
        "Parent: 'We sacrificed everything for you and this is how you repay us?'",
      reply:
        "I know what you sacrificed. I'm building my own version of a good life. That's not ingratitude.",
    },
    {
      prompt: "Sibling: 'You always get everything. I get nothing.'",
      reply:
        "I worked for what I have. If you want more, let's talk about how to get it.",
    },
    {
      prompt: "Relative: 'You've changed. You're not the same anymore.'",
      reply: "I've grown. I hope I have.",
    },
    {
      prompt: "Parent tries to make decisions for your life.",
      reply:
        "I hear your opinion and I love you. But this is my decision to make.",
    },
    {
      prompt: "Family member gossips about your choices.",
      reply: "If you have a concern, tell me directly. I prefer that.",
    },
    {
      prompt: "Parent: 'You're selfish for not moving back home.'",
      reply:
        "I'm building my life where it needs to be built. That's not selfishness.",
    },
    {
      prompt: "Relative mocks your ambitions at family dinner.",
      reply: "I'll remember this conversation when I get there.",
    },
    {
      prompt: "Parent: 'You never call anymore.'",
      reply: "You're right. I'll do better. I mean that.",
    },
    {
      prompt: "Sibling: 'You always take mom's side.'",
      reply:
        "I take the side that makes sense. It just happens to align sometimes.",
    },
    {
      prompt: "Relative: 'Your lifestyle is embarrassing for the family.'",
      reply:
        "My life is mine. I respect the family. I won't apologize for my choices.",
    },
    {
      prompt: "Parent: 'We know what's best for you.'",
      reply:
        "You know me better than anyone. But I'm the one who lives this life.",
    },
    {
      prompt: "Family puts you on the spot during a gathering.",
      reply:
        "[Speak calmly. Acknowledge. Don't get defensive. Redirect to positives.]",
    },
    {
      prompt: "Relative: 'Are you still at that same job?'",
      reply: "Yes, and I'm doing well. Thanks for asking.",
    },
    {
      prompt: "Parent: 'You should have listened to me.'",
      reply: "Maybe. I'll know more as things unfold.",
    },
    {
      prompt: "Sibling starts an argument over old history.",
      reply: "We've been through that. I'd rather focus on where we are now.",
    },
    {
      prompt: "Parent: 'You're not saving enough money.'",
      reply: "I have a plan. I'm following it.",
    },
    {
      prompt: "Relative: 'Why don't you come home more often?'",
      reply: "Life gets busy. I'll make more time. That's a fair ask.",
    },
    {
      prompt: "Parent disagrees with your relationship choice.",
      reply:
        "I understand your concern. I've made my decision and I'd like your support.",
    },
    {
      prompt: "Sibling: 'You think you don't need anyone.'",
      reply:
        "I value the people in my life. I just don't depend on them to function.",
    },
    {
      prompt: "Family member asks how much money you make.",
      reply: "Enough. I'm doing fine.",
    },
    {
      prompt: "Parent: 'You're wasting your potential.'",
      reply: "I define what my potential looks like. Let me show you.",
    },
    {
      prompt: "Relative: 'You're too old to be doing this still.'",
      reply: "Age isn't the ceiling. Progress is what matters.",
    },
    {
      prompt: "Parent: 'Why can't you be more like [sibling]?'",
      reply:
        "Because I'm not them. I'm working on being the best version of me.",
    },
    {
      prompt: "Family excludes you from a decision about your own life.",
      reply:
        "I should have been included in this. Let's talk about it before anything is decided.",
    },
  ],
  conflict: [
    {
      prompt: "Person: 'I'm going to make your life difficult.'",
      reply: "That's your choice. I won't be losing sleep over it.",
    },
    {
      prompt: "Someone: 'You started this.'",
      reply:
        "Let's agree on what actually happened before we decide who started what.",
    },
    {
      prompt: "Aggressor: 'Apologize or else.'",
      reply:
        "I'll apologize when I'm wrong. Tell me what I did wrong specifically.",
    },
    {
      prompt: "Person tries to intimidate you emotionally.",
      reply:
        "[Stay completely still. Speak slowly. Don't raise your voice. The calmer you are, the more power you have.]",
    },
    {
      prompt: "They say: 'You think you can just treat people like this?'",
      reply: "Tell me what I did and we can have a real conversation about it.",
    },
    {
      prompt: "Someone threatens to expose you.",
      reply: "There's nothing to expose. Do what you think you need to do.",
    },
    {
      prompt: "Person manipulates the situation to make you look bad.",
      reply: "Let's put the facts on the table and everyone can decide.",
    },
    {
      prompt: "Aggressor: 'You're going to regret this.'",
      reply: "I'll take that risk.",
    },
    {
      prompt: "Person denies doing something you know they did.",
      reply: "I know what happened. I don't need you to admit it to know.",
    },
    {
      prompt: "Someone gaslights you: 'That never happened.'",
      reply: "It happened. I was there.",
    },
    {
      prompt: "They say: 'Everyone hates you.'",
      reply:
        "Then they're free to stay away. I'm not here to be liked by everyone.",
    },
    {
      prompt: "Someone screams at you.",
      reply:
        "[Lower your voice and slow your speech. Their volume is not your rhythm.]",
    },
    {
      prompt: "Person: 'You'll never win this.'",
      reply: "I'm not here to win. I'm here to be right.",
    },
    {
      prompt: "They try to drag others into the argument.",
      reply: "This is between us. Let's keep it that way.",
    },
    {
      prompt: "Person: 'You're just scared.'",
      reply: "I'm choosing not to escalate. That takes more than you think.",
    },
    {
      prompt: "They bring up your past against you.",
      reply: "The past doesn't change what's being discussed right now.",
    },
    {
      prompt: "Someone: 'You're overreacting.'",
      reply: "I'm reacting proportionally. You just don't like the reaction.",
    },
    {
      prompt: "Person threatens to get physical.",
      reply: "Don't. This doesn't need to go there.",
    },
    {
      prompt: "They use personal insults to deflect.",
      reply: "That's not relevant. Stick to the issue.",
    },
    {
      prompt: "Someone tries to make you feel guilty to win.",
      reply: "Guilt doesn't change what's right here.",
    },
    {
      prompt: "Person: 'You always do this. You never change.'",
      reply: "Give me one specific example and I'll address it.",
    },
    {
      prompt: "They walk out mid-argument.",
      reply:
        "[Let them. Trying to force resolution when someone's walking out never works. Pick it up when they're ready.]",
    },
    {
      prompt: "Someone brings other people to ambush you in the argument.",
      reply: "I'm happy to talk, but not in an ambush. One on one, later.",
    },
    {
      prompt: "Person: 'If you don't do this I'll ruin your reputation.'",
      reply:
        "Then do it. My reputation is built on what I actually do, not what you say.",
    },
    {
      prompt: "They play victim after wronging you.",
      reply: "I see what you're doing. The facts are still the facts.",
    },
    {
      prompt: "Person refuses to acknowledge your point.",
      reply:
        "We're not going to resolve this if you won't engage with what I'm actually saying.",
    },
    {
      prompt: "Someone tries to provoke you to make you look unstable.",
      reply: "[Don't take the bait. Your composure is the win.]",
    },
    {
      prompt: "They apologize insincerely to end the argument.",
      reply:
        "I'd rather you understand why it matters than just end the conversation.",
    },
    {
      prompt: "Person keeps reopening resolved issues.",
      reply: "We settled that. I'm not revisiting it.",
    },
    {
      prompt: "Someone disrespects you publicly and dares you to react.",
      reply:
        "[Don't perform anger for an audience. Respond with precision, not volume.]",
    },
  ],
};
