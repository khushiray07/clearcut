# ClearCut - Professional Background Removal Tool

A full-stack MERN application for AI-powered background removal with a clean SaaS UI. Upload images, remove backgrounds using the remove.bg API, preview before/after, replace backgrounds with solid colors, and download transparent PNGs.

![ClearCut Banner](https://img.shields.io/badge/ClearCut-Background_Removal-blue?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)

## ✨ Features

- 🖼️ **Image Upload** - Support for PNG, JPG, and WebP formats (up to 10MB)
- ✂️ **AI Background Removal** - Powered by remove.bg API
- 👁️ **Before/After Preview** - Side-by-side comparison
- 🎨 **Background Replacement** - Solid colors (predefined + custom color picker)
- ⬇️ **Download** - High-quality transparent PNG export
- ⚡ **Loading States** - Smooth user experience with progress indicators
- 🚨 **Error Handling** - Comprehensive error messages and validation
- 💎 **Premium UI** - Modern glassmorphism design with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Modern CSS** - Glassmorphism effects and animations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Multer** - File upload middleware
- **Axios** - HTTP client for API calls
- **remove.bg API** - Background removal service

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- remove.bg API key ([Get one here](https://www.remove.bg/api))

## 🚀 Installation & Setup

### 1. Clone or Download the Project

```bash
cd clearcut
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
REMOVE_BG_API_KEY=your_actual_api_key_here
```

**Important:** Replace `your_actual_api_key_here` with your actual remove.bg API key.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Running the Application

You need to run both backend and frontend servers:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📖 Usage

1. **Open your browser** and navigate to `http://localhost:5173`
2. **Upload an image** by clicking "Choose Image" or dragging and dropping
3. **Click "Remove Background"** to process the image
4. **Preview** the before/after comparison
5. **Replace background** (optional) by selecting a color:
   - Choose from predefined colors (Transparent, White, Black, etc.)
   - Use the custom color picker for any color
6. **Download** your processed image as a transparent PNG

## 🎨 UI Features

- **Glassmorphism Design** - Modern frosted glass effect
- **Gradient Backgrounds** - Beautiful purple-slate gradient
- **Smooth Animations** - Fade-in and slide-up effects
- **Responsive Layout** - Works on desktop and mobile
- **Interactive Elements** - Hover effects and transitions
- **Color Preview** - Real-time background color changes




## 🔐 Environment Variables

### Backend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (default: 5000) | No |
| `REMOVE_BG_API_KEY` | Your remove.bg API key | Yes |

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- [remove.bg](https://www.remove.bg/) - Background removal API
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vite](https://vitejs.dev/) - Build tool
---

**Built with ❤️ using the MERN stack**
