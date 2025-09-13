# Obsidian Web App

A simple, Obsidian.md-inspired web application for creating and managing markdown notes in your browser.

## Features

- ✨ **Markdown Support**: Full markdown parsing with real-time preview
- 💾 **Local Storage**: Notes are saved automatically in your browser
- 🎨 **Dark Theme**: Obsidian-inspired dark UI with smooth animations
- ⌨️ **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + N`: New note
  - `Ctrl/Cmd + S`: Save current note
  - `Ctrl/Cmd + E`: Toggle preview/edit mode
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔍 **Word Count**: Real-time word count tracking
- ⚡ **Auto-save**: Notes are automatically saved as you type

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required - runs directly in the browser

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start taking notes!

### Alternative: Local Server (Recommended)

For the best experience, run it with a local server:

**Using Python 3:**
```bash
cd obsidian-web-app
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

**Using Node.js:**
```bash
cd obsidian-web-app
npx serve .
```

**Using PHP:**
```bash
cd obsidian-web-app
php -S localhost:8000
```

## Usage

1. **Create a New Note**: Click the "+ New Note" button in the sidebar
2. **Write Markdown**: Use the editor to write your markdown content
3. **Preview**: Click the "👁️ Preview Mode" button to see rendered markdown
4. **Organize**: All notes are listed in the sidebar with previews
5. **Auto-save**: Notes are saved automatically as you type

### Markdown Features Supported

- Headers (`# H1`, `## H2`, etc.)
- Bold (`**bold**`) and Italic (`*italic*`)
- Lists (ordered and unordered)
- Code blocks and inline code
- Links and images
- Blockquotes
- Horizontal rules

## File Structure

```
obsidian-web-app/
├── index.html          # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css   # Styles and theme
│   └── js/
│       ├── app.js      # Main application logic
│       └── marked.min.js # Markdown parser
├── docs/               # Documentation
└── README.md          # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Data Storage

All notes are stored locally in your browser using localStorage. Your data never leaves your device.

### Exporting Notes

To export your notes:
1. Open browser developer tools (F12)
2. Go to Application > Storage > Local Storage
3. Copy the `obsidian-notes` value
4. Save as a JSON file

### Importing Notes

To import notes:
1. Prepare a JSON file with your notes array
2. Replace the `obsidian-notes` value in localStorage
3. Refresh the page

## Development

### Customizing the Theme

Edit `assets/css/style.css` to modify colors and styles. The CSS uses CSS variables for easy customization:

```css
:root {
    --bg-primary: #202020;
    --bg-secondary: #2d2d2d;
    --accent-primary: #7e6df6;
    /* ... more variables */
}
```

### Adding Features

Main application logic is in `assets/js/app.js`. The app uses a class-based structure for easy extensibility.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

If you encounter any issues or have questions:

1. Check the browser console for errors
2. Ensure JavaScript is enabled in your browser
3. Try clearing browser cache and reloading
4. Open an issue on GitHub with details

## Roadmap

- [ ] Cloud synchronization
- [ ] Note folders/categories
- [ ] Search functionality
- [ ] Export to PDF/Markdown files
- [ ] Themes system
- [ ] Plugin system
- [ ] Collaborative editing

---

Happy note-taking! 📝