# What's My IP? - Chrome Extension

*[Versión en Español](README.es.md)*

## ☕ Support the Project

If you like this extension and want to support its development, you can buy me a coffee:

[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a-coffee-orange?style=for-the-badge&logo=buy-me-a-coffee)](https://buy.stripe.com/cNi00igBN2Ki881b756EU00)

A modern Chrome extension with tech/hacker styling that displays your public IP address quickly and attractively.

## 🌟 Features

- **Tech/Hacker Design**: Cyberpunk-style interface with neon colors and futuristic effects
- **Public IP**: Gets your real public IP address
- **Additional Information**: Shows location and ISP when available
- **Copy to Clipboard**: Copy your IP with a single click
- **Quick Refresh**: Button to refresh the information
- **Visual Effects**: Animated scanlines and tech transitions
- **Buy me a Coffee**: Integrated button to support the developer
- **Responsive**: Perfectly adapts to Chrome's popup size

## 📁 Project Structure

```
w-my-ip/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.js              # Application logic
├── styles.css            # Modern styles
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## 🚀 Installation

1. **Clone or download** this repository
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable "Developer mode"** (toggle in the top right corner)
4. **Click "Load unpacked extension"**
5. **Select** the `w-my-ip` folder
6. The extension is ready to use!

## 🔧 Usage

1. Click the extension icon in the toolbar
2. The extension will automatically get your public IP
3. You can copy the IP by clicking "Copy IP"
4. Use "Refresh" to get the most recent IP

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern design with gradients and glass effects
- **JavaScript (ES6+)**: Application logic
- **Chrome Extension API**: Chrome integration
- **External APIs**: 
  - `ipapi.co` - For IP and geographic information
  - `ipify.org` - As backup for IP retrieval

## 🎨 Design Features

- **Cyberpunk Style**: Neon colors (green #00ff87 and cyan #00ffff) on dark background
- **Monospace Typography**: Code fonts like Fira Code for tech look
- **Scanline Effects**: Animated lines simulating CRT monitors
- **Neon Borders**: Glowing effects characteristic of hacker style
- **Tech Animations**: Futuristic transitions and visual effects
- **Responsive**: Adapted for popup size

## 🔒 Permissions

The extension requires the following permissions:
- `activeTab`: To function as a Chrome extension
- `tabs`: To open the "Buy me a coffee" link in a new tab
- `https://api.ipify.org/*`: To get the public IP
- `https://ipapi.co/*`: To get additional information

## 📝 Development Notes

- The extension uses Manifest V3 (the latest version)
- Compatible with the latest versions of Chrome
- Does not store personal data
- All queries are made securely via HTTPS

## 🤝 Contributing

Contributions are welcome! If you have ideas to improve the extension:

1. Fork the project
2. Create a branch for your feature
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

Your support is greatly appreciated and helps me continue creating useful tools like this.

## 📄 License

This project is under the MIT License. See the LICENSE file for more details.