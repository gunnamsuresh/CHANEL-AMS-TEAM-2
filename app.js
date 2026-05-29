// Chat application logic
class ChatApp {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatForm = document.getElementById('chatForm');
        this.userInput = document.getElementById('userInput');
        this.sendButton = document.getElementById('sendButton');
        
        this.init();
    }
    
    init() {
        // Add event listener for form submission
        this.chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleUserMessage();
        });
        
        // Add timestamp to initial bot message
        this.updateMessageTime();
    }
    
    handleUserMessage() {
        const message = this.userInput.value.trim();
        
        if (!message) return;
        
        // Display user message
        this.addMessage(message, 'user');
        
        // Clear input
        this.userInput.value = '';
        
        // Disable send button while processing
        this.sendButton.disabled = true;
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate bot response (replace with actual API call)
        setTimeout(() => {
            this.removeTypingIndicator();
            this.getBotResponse(message);
            this.sendButton.disabled = false;
            this.userInput.focus();
        }, 1000 + Math.random() * 1000);
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<strong>${sender === 'user' ? 'You' : 'Bot'}:</strong> ${this.escapeHtml(text)}`;
        
        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = this.getCurrentTime();
        
        messageDiv.appendChild(messageContent);
        messageDiv.appendChild(messageTime);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    getBotResponse(userMessage) {
        // Simple rule-based responses (replace with actual AI/API integration)
        const responses = this.generateResponse(userMessage.toLowerCase());
        this.addMessage(responses, 'bot');
    }
    
    generateResponse(message) {
        // Simple pattern matching for demo purposes
        const responses = {
            greetings: [
                "Hello! How can I assist you today?",
                "Hi there! What would you like to know?",
                "Hey! I'm here to help. What's your question?"
            ],
            farewell: [
                "Goodbye! Feel free to come back if you have more questions.",
                "See you later! Have a great day!",
                "Bye! Don't hesitate to return if you need help."
            ],
            thanks: [
                "You're welcome! Happy to help!",
                "My pleasure! Let me know if you need anything else.",
                "Glad I could help! Feel free to ask more questions."
            ],
            help: [
                "I'm here to answer your questions! Just type anything you'd like to know.",
                "You can ask me about various topics. What would you like to know?",
                "I'm a Q&A assistant. Ask me anything and I'll do my best to help!"
            ],
            default: [
                "That's an interesting question! In a production environment, I would connect to an AI service to provide better answers.",
                "I understand your question. This is a demo version - in production, I'd use advanced AI to give you detailed answers.",
                "Great question! To provide accurate answers, this app can be integrated with OpenAI, Claude, or other AI services.",
                "I'm processing your question. In a full implementation, I would query a knowledge base or AI model for the best answer."
            ]
        };
        
        // Check for greetings
        if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/i.test(message)) {
            return this.getRandomResponse(responses.greetings);
        }
        
        // Check for farewell
        if (/^(bye|goodbye|see you|farewell|exit|quit)/i.test(message)) {
            return this.getRandomResponse(responses.farewell);
        }
        
        // Check for thanks
        if (/(thank|thanks|appreciate)/i.test(message)) {
            return this.getRandomResponse(responses.thanks);
        }
        
        // Check for help
        if (/(help|what can you do|how do you work)/i.test(message)) {
            return this.getRandomResponse(responses.help);
        }
        
        // Default response
        return this.getRandomResponse(responses.default);
    }
    
    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }
    
    updateMessageTime() {
        const times = document.querySelectorAll('.message-time');
        times.forEach(time => {
            if (!time.textContent) {
                time.textContent = this.getCurrentTime();
            }
        });
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the chat app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatApp();
});

// Made with Bob
