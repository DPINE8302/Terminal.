# Terminal Portfolio v1.5.2 - Kirati Rattanaporn

An interactive retro-terminal style portfolio featuring draggable windows, multiple themes, and dynamic effects.

## ✨ Features

- **Interactive Terminal Interface**: Command-based navigation with draggable windows
- **Multiple Themes**: 6 different themes (Matrix, Fire, Ice, Neon, Error, Inverse)
- **Matrix Rain Animation**: Canvas-based background effects
- **CRT Effects**: Scanlines and flickering for authentic retro feel
- **Glitch Transitions**: Smooth theme switching with glitch effects
- **Responsive Design**: Works on desktop, tablet, and mobile
- **TypeScript Support**: Full type safety throughout
- **Modern Tech Stack**: React, Vite, Zustand for state management

## 🛠️ Built With

- **Framework**: React 18 with Vite
- **Styling**: CSS Variables + CSS Modules
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Draggable**: react-draggable
- **Typography**: react-typed

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DPINE8302/Terminal-2.0.git
   cd Terminal-2.0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

This project is configured for automatic deployment to GitHub Pages.

### GitHub Pages Deployment

1. **Enable GitHub Pages** in your repository settings
2. **Set source** to "GitHub Actions"
3. **Push to main branch** - The GitHub Actions workflow will automatically build and deploy

The deployment workflow:
- Runs on every push to the main branch
- Builds the project using Vite
- Deploys to GitHub Pages automatically

### Manual Deployment

```bash
# Build for production
npm run build

# Preview the build locally
npm run preview
```

## 📱 Available Commands

- `whoami` - Display system information and personal details
- `skills` - Show technical skills and proficiencies  
- `projects` - Browse portfolio projects
- `contact` - Get contact information
- `help` - Show available commands
- `clear` - Clear all windows

## 🎨 Themes

Switch between 6 different retro themes:
- **Matrix** (Default) - Classic green-on-black terminal
- **Fire** - Orange/red color scheme
- **Ice** - Cool blue tones
- **Neon** - Bright pink/cyan colors
- **Error** - Red warning theme
- **Inverse** - Light mode variant

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── content/         # Window content components
│   ├── CanvasBackground.jsx
│   ├── Header.jsx
│   ├── Window.jsx
│   └── ...
├── data/                # Content data
│   └── content.json
├── store/               # State management
│   └── useStore.js
└── index.css           # Global styles and themes
```

## 🌟 About Kirati (Win)

Grade 10 student from Bangkok, Thailand, passionate about:
- Technology and programming
- Robotics (Multiple national gold medals 2022-2024)
- Filmmaking and photography
- Web development and UI/UX design

## 📞 Contact

- **Email**: contact@devw.space
- **Website**: [devw.space](https://devw.space)
- **GitHub**: [@DPINE8302](https://github.com/DPINE8302)
- **Instagram**: [@Win.rn](https://www.instagram.com/Win.rn)
- **Photography**: [@Win.albums](https://www.instagram.com/Win.albums)
- **YouTube**: [Channel](https://www.youtube.com/channel/UCMQefq5ku1GHvTm50Ysixyg)

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Inspired by retro terminal aesthetics
- Built with modern React and web technologies
- Thanks to the open source community

---

**Made with ❤️ by Kirati Rattanaporn (Win)**

Version 1.5.2
© 2025 Wiqnnc_. All Rights Reserved.
Made with love by Win.
**Version 1.5.2**  
**© 2025 Wiqnnc_. All Rights Reserved.**  
**Made with love by Win.**
