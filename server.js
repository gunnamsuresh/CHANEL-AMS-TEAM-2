const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Simple in-memory knowledge base for demo
const knowledgeBase = {
    // General questions
    'what is your name': 'I am a Q&A Chat Agent, designed to help answer your questions!',
    'what can you do': 'I can answer questions, provide information, and have conversations with you. Try asking me anything!',
    'how are you': 'I\'m doing great! Thanks for asking. How can I help you today?',
    'what is javascript': 'JavaScript is a high-level, interpreted programming language that is one of the core technologies of the World Wide Web.',
    'what is nodejs': 'Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser.',
    'what is express': 'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.',
    
    // SAP-related questions from Excel file
    'how to remove credit block from sales order': 'Use tcode VKM4 in SAP to remove Credit Block from sales orders',
    'remove credit block': 'Use tcode VKM4 in SAP to remove Credit Block from sales orders',
    'credit block': 'Use tcode VKM4 in SAP to remove Credit Block from sales orders',
    
    'why is schedule line not getting confirmed in sales order': 'Check status of the Sales Order at header level to see if there is a block. Check if the material used has correct grid. If the grid is old, system will not confirm the schedule lines',
    'schedule line not confirmed': 'Check status of the Sales Order at header level to see if there is a block. Check if the material used has correct grid. If the grid is old, system will not confirm the schedule lines',
    'schedule line': 'Check status of the Sales Order at header level to see if there is a block. Check if the material used has correct grid. If the grid is old, system will not confirm the schedule lines',
    
    'why delivery not dropped to axis': 'Check if promocode is maintained in ZSD_DEALNO table',
    'delivery not dropped': 'Check if promocode is maintained in ZSD_DEALNO table',
    'axis delivery': 'Check if promocode is maintained in ZSD_DEALNO table',
    
    'why delivery is not getting created': 'Check if there is delivery block',
    'delivery not created': 'Check if there is delivery block',
    'delivery block': 'Check if there is delivery block',
    
    'items are getting rejected in the orders with complete allocation cut': 'Check if there is sufficient quantities available in allocation in tcode ZALLALV',
    'complete allocation cut': 'Check if there is sufficient quantities available in allocation in tcode ZALLALV',
    'items rejected': 'Check if there is sufficient quantities available in allocation in tcode ZALLALV',
    
    // 5 Additional SAP questions
    'how to create sales order in sap': 'Use transaction code VA01 in SAP to create a new sales order. Enter the order type, sales organization, distribution channel, and division, then add customer and material details.',
    'create sales order': 'Use transaction code VA01 in SAP to create a new sales order. Enter the order type, sales organization, distribution channel, and division, then add customer and material details.',
    'va01': 'VA01 is the transaction code used to create sales orders in SAP SD module.',
    
    'how to check stock availability': 'Use transaction code MD04 or MMBE to check stock availability in SAP. MD04 shows stock/requirements list for a material, while MMBE displays stock overview by plant and storage location.',
    'stock availability': 'Use transaction code MD04 or MMBE to check stock availability in SAP. MD04 shows stock/requirements list for a material, while MMBE displays stock overview by plant and storage location.',
    'md04': 'MD04 is used to display stock/requirements list for materials in SAP.',
    
    'how to change sales order': 'Use transaction code VA02 to change an existing sales order in SAP. Enter the sales order number and make necessary modifications to header or item level data.',
    'change sales order': 'Use transaction code VA02 to change an existing sales order in SAP. Enter the sales order number and make necessary modifications to header or item level data.',
    'va02': 'VA02 is the transaction code used to change existing sales orders in SAP SD module.',
    
    'how to display sales order': 'Use transaction code VA03 to display a sales order in SAP. Enter the sales order number to view all details in display mode without making changes.',
    'display sales order': 'Use transaction code VA03 to display a sales order in SAP. Enter the sales order number to view all details in display mode without making changes.',
    'va03': 'VA03 is the transaction code used to display sales orders in SAP SD module in display-only mode.',
    
    'how to create delivery in sap': 'Use transaction code VL01N to create an outbound delivery in SAP. Enter the shipping point and selection date, then select the sales orders to create deliveries. You can also use VL10B for collective processing of multiple orders.',
    'create delivery': 'Use transaction code VL01N to create an outbound delivery in SAP. Enter the shipping point and selection date, then select the sales orders to create deliveries. You can also use VL10B for collective processing of multiple orders.',
    'vl01n': 'VL01N is the transaction code used to create outbound deliveries in SAP SD module.'
};

// API endpoint for chat
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }
    
    // Simulate processing delay
    setTimeout(() => {
        const response = generateResponse(message.toLowerCase());
        res.json({ 
            response,
            timestamp: new Date().toISOString()
        });
    }, 500 + Math.random() * 1000);
});

// Generate response based on message
function generateResponse(message) {
    // Check knowledge base first
    for (const [question, answer] of Object.entries(knowledgeBase)) {
        if (message.includes(question)) {
            return answer;
        }
    }
    
    // Pattern-based responses
    if (/^(hi|hello|hey|greetings)/i.test(message)) {
        const greetings = [
            "Hello! How can I assist you today?",
            "Hi there! What would you like to know?",
            "Hey! I'm here to help. What's your question?"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    if (/(bye|goodbye|see you)/i.test(message)) {
        const farewells = [
            "Goodbye! Feel free to come back if you have more questions.",
            "See you later! Have a great day!",
            "Bye! Don't hesitate to return if you need help."
        ];
        return farewells[Math.floor(Math.random() * farewells.length)];
    }
    
    if (/(thank|thanks)/i.test(message)) {
        const thanks = [
            "You're welcome! Happy to help!",
            "My pleasure! Let me know if you need anything else.",
            "Glad I could help! Feel free to ask more questions."
        ];
        return thanks[Math.floor(Math.random() * thanks.length)];
    }
    
    if (/(help|what can you do)/i.test(message)) {
        return "I can answer questions about various topics. Try asking me about JavaScript, Node.js, or Express. You can also just chat with me!";
    }
    
    // Default responses
    const defaults = [
        "That's an interesting question! I'm still learning, but I'll do my best to help.",
        "I understand your question. Could you provide more details?",
        "Great question! While I may not have all the answers, I'm here to assist you.",
        "I'm processing your question. In a full implementation, I would query a comprehensive knowledge base."
    ];
    
    return defaults[Math.floor(Math.random() * defaults.length)];
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve index.html for root path
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Q&A Chat Agent server is running on http://localhost:${PORT}`);
    console.log(`📝 Open your browser and navigate to http://localhost:${PORT}`);
});

// Made with Bob
