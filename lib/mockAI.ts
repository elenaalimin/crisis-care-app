interface Message {
  role: 'user' | 'assistant' | 'advocate'
  content: string
}

interface AIResponse {
  content: string
  isCrisis?: boolean
  requiresEscalation?: boolean
}

// Trauma-informed response templates - friendly, safe space, anonymous
const responseTemplates = {
  greeting: [
    "Hi there. I'm here to listen, and this is a completely safe and anonymous space. You can share as much or as little as you'd like. What brings you here today?",
    "Welcome. This is a confidential space where you can talk freely. Nothing you share will be stored or shared. How can I support you right now?",
    "Hello. I'm glad you're here. This is your space, and you're in control. You can share what feels comfortable, and everything stays completely private. What would be most helpful for you?",
  ],
  immediateHelp: [
    "I hear you need help right now, and I want you to know you're in a safe space. Your safety is the most important thing. If you're in immediate danger, please call 911. I'm here to help you figure out what you need, and everything you share stays completely anonymous.",
    "Thank you for reaching out. This is a safe space, and you can share what feels comfortable. If you're in immediate danger, please call 911. For 24/7 support, you can reach the National Sexual Assault Hotline at 800-656-4673. What feels most urgent for you right now?",
    "I'm here with you. This is a confidential space where you can talk freely. If you're in immediate danger, please call 911. Otherwise, I'm here to help you figure out what you need. What would be most helpful?",
  ],
  talkToSomeone: [
    "It's completely understandable that you want to talk to someone. You have options: you can speak with a trained advocate through the National Sexual Assault Hotline at 800-656-4673, or we can continue talking here. What feels right for you?",
    "Talking to someone can be really helpful. There are trained advocates available 24/7 at 800-656-4673 who can provide support. I'm also here to listen and help you figure out what you need.",
    "You deserve support. Would you like information about talking to a live advocate, or would you prefer to continue our conversation here? Both are valid options.",
  ],
  information: [
    "I'm here to provide information and support. What kind of information would be most helpful? I can share about resources, your rights, support options, or anything else you'd like to know.",
    "What information would be most helpful for you right now? I can provide information about resources, support services, your rights, or help you understand your options.",
    "I'd be happy to share information. What would you like to know more about? Whether it's about resources, support services, or your rights, I'm here to help.",
  ],
  grounding: [
    "Grounding techniques can help when things feel overwhelming. Here's a simple one: Take 5 deep breaths, then name 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. Would you like to try this together, or would you prefer a different technique?",
    "When things feel overwhelming, grounding can help bring you back to the present moment. Try this: Place your feet flat on the floor and notice the feeling of your feet on the ground. Take a slow breath in, and as you breathe out, notice your body in the chair. You're safe right now, in this moment. Would you like more grounding techniques?",
    "Grounding techniques can help when you're feeling overwhelmed or disconnected. One technique is the 5-4-3-2-1 method: notice 5 things you see, 4 things you can touch, 3 things you hear, 2 things you smell, and 1 thing you taste. This helps bring your attention to the present moment. Would you like to try this or learn other techniques?",
  ],
  validation: [
    "What you're experiencing is valid, and your feelings make sense. You didn't deserve what happened to you. How are you feeling right now?",
    "I want you to know that what happened to you was not your fault. Your reactions and feelings are completely understandable. You're doing the best you can.",
    "Thank you for sharing that with me. Your experience matters, and your feelings are valid. You're showing strength by reaching out for support.",
  ],
  crisis: [
    "I'm concerned about your safety. If you're in immediate danger, please call 911 right away. Your safety is the most important thing. For 24/7 support, you can also reach the National Sexual Assault Hotline at 800-656-4673 or text HOME to 741741 for the Crisis Text Line.",
    "Your safety matters. If you're in immediate danger, please call 911 or your local emergency services. You can also reach the National Sexual Assault Hotline at 800-656-4673 anytime, day or night. You don't have to go through this alone.",
    "If you're in immediate danger, please call 911. For support right now, you can reach the National Sexual Assault Hotline at 800-656-4673 (24/7) or text HOME to 741741. There are people who want to help you.",
  ],
  general: [
    "I'm here to listen, and this is a safe space. Can you tell me more about what you're experiencing or what you need right now? Everything you share stays completely private.",
    "Thank you for sharing that with me. This is your space, and you're in control. How can I best support you right now?",
    "I hear you, and I want you to know this is a confidential space. What would be most helpful for you in this moment?",
    "You're not alone in this. This is a safe, anonymous space where you can talk freely. I'm here to help you figure out what you need.",
  ],
}

// Crisis detection keywords
const crisisKeywords = [
  'suicide', 'kill myself', 'end my life', 'hurt myself', 'immediate danger',
  'being hurt right now', 'someone is hurting me', 'in danger right now',
  'emergency', '911', 'unsafe', 'scared for my life', 'afraid for my safety'
]

// Helper function to detect crisis
function detectCrisis(message: string): boolean {
  const lowerMessage = message.toLowerCase()
  return crisisKeywords.some(keyword => lowerMessage.includes(keyword))
}

// Helper function to categorize user intent
function categorizeIntent(message: string): keyof typeof responseTemplates {
  const lowerMessage = message.toLowerCase()
  
  if (detectCrisis(message)) return 'crisis'
  if (lowerMessage.includes('immediate help') || lowerMessage.includes('need help now')) return 'immediateHelp'
  if (lowerMessage.includes('talk to someone') || lowerMessage.includes('speak with')) return 'talkToSomeone'
  if (lowerMessage.includes('information') || lowerMessage.includes('know about') || lowerMessage.includes('tell me about')) return 'information'
  if (lowerMessage.includes('grounding') || lowerMessage.includes('overwhelmed') || lowerMessage.includes('anxious') || lowerMessage.includes('panic')) return 'grounding'
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) return 'greeting'
  if (lowerMessage.includes('feel') || lowerMessage.includes('experience') || lowerMessage.includes('happened')) return 'validation'
  
  return 'general'
}

// Generate a mock AI response
export function generateMockResponse(messages: Message[]): AIResponse {
  const lastMessage = messages[messages.length - 1]
  if (!lastMessage || lastMessage.role !== 'user') {
    return {
      content: responseTemplates.greeting[0],
      isCrisis: false,
      requiresEscalation: false,
    }
  }

  const userMessage = lastMessage.content
  const isCrisis = detectCrisis(userMessage)
  const intent = categorizeIntent(userMessage)
  
  // Get appropriate response template
  const templates = responseTemplates[intent]
  const randomResponse = templates[Math.floor(Math.random() * templates.length)]
  
  // Add crisis resources if crisis detected
  let content = randomResponse
  if (isCrisis) {
    content += `\n\n⚠️ **If you are in immediate danger, please call 911 or your local emergency services immediately.**\n\nFor 24/7 support, you can reach:\n- National Sexual Assault Hotline: 800-656-4673\n- Crisis Text Line: Text HOME to 741741`
  }

  return {
    content,
    isCrisis,
    requiresEscalation: isCrisis,
  }
}

// Simulate API delay for realism
export function simulateDelay(ms: number = 800): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

