# MyArrupeCompanion - Multi-AI Academic Companion

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://app.netlify.com/sites/your-site-name/deploys)
[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/yourusername/myarrupecompanion)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Your AI-powered academic companion with multi-provider support (OpenAI, Claude, Gemini) designed specifically for students. Manage schedules, assignments, community service, and get intelligent assistance with your academic life.

## 🌟 Features

- **🤖 Multi-AI Integration**: OpenAI GPT-4, Anthropic Claude, and Google Gemini with automatic fallback
- **📱 Progressive Web App**: Install on any device, works offline
- **🎤 Voice Recognition**: Natural language voice commands and text-to-speech
- **📧 Smart Processing**: Upload syllabi, emails, and documents for AI analysis
- **💬 WhatsApp Integration**: Get reminders directly on WhatsApp
- **🏠 Community Management**: Track mass service, kitchen duties, and house responsibilities
- **📅 Intelligent Scheduling**: AI-optimized schedule management
- **🔔 Smart Reminders**: Multi-channel notification system
- **🌙 Offline Support**: Core features work without internet

## 🚀 Quick Deployment on Netlify

### Step 1: Download and Organize Files

1. **Download these files one by one and create this folder structure:**

```
your-project-folder/
├── index.html                    # Main HTML file (download first)
├── manifest.json                 # PWA manifest
├── sw.js                         # Service worker
├── package.json                  # Dependencies
├── netlify.toml                  # Netlify configuration
├── README.md                     # This file
├── netlify/
│   └── functions/
│       ├── openai-chat.js        # OpenAI serverless function
│       ├── claude-chat.js        # Claude serverless function
│       └── gemini-chat.js        # Gemini serverless function
└── icons/                        # Create this folder for PWA icons
    ├── icon-72x72.png
    ├── icon-96x96.png
    ├── icon-128x128.png
    ├── icon-144x144.png
    ├── icon-152x152.png
    ├── icon-192x192.png
    ├── icon-384x384.png
    └── icon-512x512.png
```

### Step 2: Create PWA Icons (Optional)

Create a simple icon or use any graduation-themed icon in different sizes. You can use online tools like [Favicon Generator](https://realfavicongenerator.net/) or just create a simple colored square with "🎓" emoji.

### Step 3: Deploy to Netlify

#### Method 1: Drag and Drop (Easiest)
1. Go to [Netlify](https://netlify.com) and sign up/login
2. Drag your entire project folder to the deploy area
3. Your site will be live instantly!

#### Method 2: Git Integration (Recommended)
1. Create a GitHub repository
2. Upload all your files to the repository
3. Connect your GitHub repo to Netlify
4. Netlify will automatically deploy on every push

### Step 4: Configure Environment Variables

**CRITICAL**: Add your API keys in Netlify Dashboard:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Environment variables**
3. Add these variables:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here

# Claude Configuration  
CLAUDE_API_KEY=sk-ant-your-claude-api-key-here

# Gemini Configuration
GEMINI_API_KEY=your-gemini-api-key-here
```

### Step 5: Get Your API Keys

#### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create account/login
3. Generate new API key
4. Copy and add to Netlify environment variables

#### Claude API Key  
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create account/login
3. Generate new API key
4. Copy and add to Netlify environment variables

#### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create account/login
3. Generate new API key
4. Copy and add to Netlify environment variables

### Step 6: Test Your Deployment

1. Visit your Netlify site URL (something like `https://amazing-name-123456.netlify.app`)
2. Open AI Settings and configure your API keys in the app
3. Test the AI chat functionality
4. Try uploading a document
5. Test voice recognition (if supported by your browser)

## 🔧 Advanced Configuration

### Custom Domain Setup
1. In Netlify Dashboard → Domain settings
2. Add your custom domain
3. Follow DNS configuration instructions

### Performance Optimization
- The app includes automatic caching
- Service worker handles offline functionality
- Static assets are optimized for fast loading

### Security Features
- API keys are stored securely in environment variables
- CORS protection for serverless functions
- Content Security Policy headers
- XSS and clickjacking protection

## 🎯 User Guide

### First Time Setup
1. **Sign Up**: Create your student account
2. **AI Configuration**: Add at least one AI provider API key
3. **Profile Setup**: Add your university, WhatsApp number
4. **Import Data**: Upload your class schedule or syllabus

### Key Features Usage

#### AI Chat Assistant
- Type naturally: "Add my math homework due tomorrow"
- Voice commands: Click the microphone button
- Upload documents: Drag and drop files for AI analysis

#### Schedule Management
- **Manual Entry**: Use the "Add Class" button
- **AI Import**: Upload your syllabus or timetable
- **Voice Entry**: Say "I have Biology lab every Tuesday at 2 PM"

#### Task Management
- **Quick Add**: Use quick action buttons
- **Smart Parsing**: AI extracts due dates and priorities
- **Reminders**: Automatic notifications and WhatsApp alerts

#### Community Service Tracking
- **Service Types**: Mass, kitchen duty, cleaning, gardening
- **Recurring Events**: Set up weekly/monthly rotations
- **Hour Tracking**: Automatic calculation of service hours

### WhatsApp Integration
1. Add your WhatsApp number in AI Settings
2. Click "Connect WhatsApp" button
3. Send the verification message
4. You'll receive deadline reminders on WhatsApp

## 🛠️ Development

### Local Development
```bash
# Install dependencies
npm install

# Start local development server
netlify dev

# Your app will be available at http://localhost:8888
```

### Adding New Features
- Serverless functions go in `netlify/functions/`
- Static assets can be added to the root directory
- Environment variables can be set in `.env` file for local development

## 📱 PWA Features

- **Installable**: Add to home screen on mobile/desktop
- **Offline Support**: Core features work without internet
- **Push Notifications**: Deadline and schedule reminders
- **Background Sync**: Data syncs when connection returns

## 🤝 Support

### Troubleshooting

**AI Not Working?**
- Check API keys in Netlify environment variables
- Ensure at least one provider is configured
- Check browser console for errors

**Voice Recognition Not Working?**
- Use Chrome/Edge browsers for best support
- Allow microphone permissions
- Check for HTTPS (required for voice features)

**WhatsApp Integration Issues?**
- Ensure correct phone number format (+1234567890)
- WhatsApp must be installed on your device
- Feature works by opening WhatsApp web/app

**PWA Installation Issues?**
- Use supported browsers (Chrome, Edge, Safari, Firefox)
- Site must be served over HTTPS
- Clear cache and reload if installation prompt doesn't appear

### Getting Help
1. Check the browser console for error messages
2. Verify all environment variables are set correctly
3. Test with a simple message first: "Hello"
4. Ensure you have a stable internet connection for AI features

## 📊 Performance Tips

- **Optimize API Usage**: The app automatically manages API calls efficiently
- **Cache Management**: Service worker handles intelligent caching
- **Battery Saving**: Voice recognition stops automatically to save battery
- **Data Usage**: AI responses are optimized for mobile data

## 🔒 Privacy & Security

- **Local Storage**: All personal data stays in your browser
- **API Keys**: Securely stored in Netlify environment (never exposed to frontend)
- **No Data Collection**: We don't collect or store your personal information
- **Encrypted Storage**: Local data is base64 encoded for basic protection

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for Arrupe College students and the wider academic community
- Powered by OpenAI, Anthropic, and Google AI technologies
- Hosted on Netlify's amazing platform
- Inspired by the Jesuit tradition of academic excellence

---

**Ready to revolutionize your student life?** 🎓✨

Deploy now and experience the future of academic assistance!

For updates and support, visit: [https://github.com/yourusername/myarrupecompanion](https://github.com/yourusername/myarrupecompanion)