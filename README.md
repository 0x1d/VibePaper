# 🌌 VibePaper

VibePaper is a premium, mobile-first web application designed to generate high-fidelity phone wallpapers using generative AI. By combining the power of **Gemini 3 Pro Image** with a sleek, immersive user interface, VibePaper allows users to transform abstract vibes into stunning 4K visuals.

![VibePaper Banner](./screenshot.svg)

## ✨ Features

- **Vibe-to-Visual**: Describe a mood, lighting, or style (e.g., *"Neon-drenched rainy Tokyo streets, cinematic lighting"*) and watch it come to life.
- **High Resolution**: Support for **1K, 2K, and 4K** exports to ensure your wallpaper looks crisp on any device.
- **Mobile Optimized**: Native-feeling aspect ratios (9:16, 2:3) designed specifically for smartphone screens.
- **Smart Remixing**: Use an existing generation as a style reference to iterate on a specific aesthetic.
- **Immersive Vault**: A beautiful, minimalist gallery to view and manage your generated collection.

## 🚀 Tech Stack

- **Framework**: React 19 (Functional Components & Hooks)
- **Styling**: Tailwind CSS
- **AI Engine**: Google Gemini API (@google/genai)
- **Models**: `gemini-3-pro-image-preview` for state-of-the-art image synthesis.

## 🛠️ Configuration

The application requires a Google Gemini API Key. 

- **In Development/Production**: Set the `API_KEY` environment variable.
- **In AI Studio Preview**: The app integrates with the `window.aistudio` bridge to allow secure key selection.

```json
{
  "API_KEY": "your_key_here"
}
```

## 🎨 Design Philosophy

VibePaper utilizes a "Glassmorphism" aesthetic with a deep `#050505` obsidian base. The UI is designed to get out of the way, making the user's generated art the primary focus.

---
*Generated with VibePaper AI Engine*
