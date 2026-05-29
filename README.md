# Q&A Chat Agent Web Application

A modern, responsive web-based question and answer chat agent built with vanilla JavaScript, HTML, CSS, and Node.js/Express backend.

## 🚀 Quick Start (No Installation Required)

**Want to try it immediately without installing anything?**

Simply open `index-standalone.html` in your web browser! This version works completely offline without any server or dependencies.

## Two Versions Available

1. **Standalone Version** (`index-standalone.html`) - No installation required, works directly in browser
2. **Server Version** (`index.html` + `server.js`) - Full-featured with Node.js backend

## Features

- 💬 Real-time chat interface
- 🎨 Beautiful gradient UI design
- 📱 Fully responsive (mobile & desktop)
- ⚡ Fast and lightweight
- 🤖 Pattern-based response system
- 🔄 Typing indicators
- ⏰ Message timestamps
- 🎯 Simple and intuitive UX

## Project Structure

```
qa-chat-agent/
├── index.html          # Main HTML file with chat interface
├── styles.css          # CSS styling for the chat UI
├── app.js             # Frontend JavaScript logic
├── server.js          # Backend Express server
├── package.json       # Node.js dependencies
└── README.md          # This file
```

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd "c:/Users/SureshGunnam/OneDrive - IBM/Desktop/CHANEL AMS TEAM 2"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

### Option 1: Using Node.js (Production)

```bash
npm start
```

### Option 2: Using Nodemon (Development - Auto-restart)

```bash
npm run dev
```

The server will start on `http://localhost:3000`

Open your web browser and navigate to:
```
http://localhost:3000
```

## Usage

1. Type your question in the input field at the bottom
2. Press Enter or click the send button
3. The bot will respond with an answer
4. Continue the conversation!

### Example Questions

Try asking:
- "Hi" or "Hello"
- "What can you do?"
- "What is JavaScript?"
- "What is Node.js?"
- "What is Express?"
- "Help"
- "Thank you"
- "Goodbye"

## API Endpoints

### POST `/api/chat`
Send a message to the chat agent.

**Request Body:**
```json
{
  "message": "Your question here"
}
```

**Response:**
```json
{
  "response": "Bot's answer",
  "timestamp": "2026-05-29T15:41:30.000Z"
}
```

### GET `/api/health`
Check server health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-05-29T15:41:30.000Z"
}
```

## Customization

### Adding New Responses

Edit the `knowledgeBase` object in `server.js`:

```javascript
const knowledgeBase = {
    'your question': 'Your answer here',
    // Add more Q&A pairs
};
```

### Changing Colors

Modify the gradient colors in `styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modifying Port

Change the port in `server.js`:

```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your preferred port
```

Or set an environment variable:
```bash
PORT=8080 npm start
```

## Integration with AI Services

To integrate with real AI services (OpenAI, Claude, etc.):

1. Install the AI service SDK:
   ```bash
   npm install openai
   # or
   npm install @anthropic-ai/sdk
   ```

2. Update the `generateResponse` function in `server.js` to call the AI API

3. Add your API key to environment variables:
   ```bash
   OPENAI_API_KEY=your_api_key_here
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- **Frontend:**
  - HTML5
  - CSS3 (with animations and gradients)
  - Vanilla JavaScript (ES6+)

- **Backend:**
  - Node.js
  - Express.js
  - CORS middleware

## Future Enhancements

- [ ] Integration with OpenAI/Claude API
- [ ] User authentication
- [ ] Chat history persistence
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] File upload support
- [ ] Markdown rendering
- [ ] Code syntax highlighting
- [ ] Export chat history

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
PORT=3001 npm start
```

### Dependencies Not Installing
Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Server Not Starting
Make sure Node.js is installed:
```bash
node --version
npm --version
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## Support

For questions or issues, please open an issue in the repository.

---

**Enjoy chatting with your Q&A agent! 🚀**