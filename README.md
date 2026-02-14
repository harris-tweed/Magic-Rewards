## ✨ Magic Rewards

A lightweight React app that turns small achievements into magical moments.

Select (or create) a reward theme — like Puppies, Space, or Unicorns — and Magic Rewards fetches a kid-friendly GIF from Giphy, complete with celebratory confetti.

Designed for simplicity, delight, and zero backend complexity.

## 🎯 Purpose

Magic Rewards was built as a simple way to create positive reinforcement moments for kids.

Whether it's finishing homework, tidying up, or practicing music — click a button and turn the moment into something celebratory.

## 🚀 Demo Flow

Enter a Giphy API key

Choose a reward category (or create your own)

Click “GIVE ME MY REWARD!”

Enjoy a G-rated celebratory GIF 🎉

## 🏗 Tech Stack

React (Vite)

@giphy/js-fetch-api for GIF search

canvas-confetti for celebration animation

Lightweight internal state machine for UI flow

No backend. All API calls are made directly from the client.

## 🔑 Getting Started
1. Get a Giphy API Key

Create a free developer key at:
https://developers.giphy.com/

2. Install dependencies
npm install

3. Run locally
npm run dev

When the app loads, enter your Giphy API key in the UI.

## 🔒 Security & Deployment Notes

The Giphy API key is stored in localStorage.

This project is intentionally frontend-only.

Do not use a sensitive or production-level API key.

If deploying publicly, consider:

Proxying Giphy requests through a backend

Using environment variables instead of manual key entry

Adding basic rate limiting

## 🧠 Design Choices

Uses rating: 'g' to ensure kid-friendly content.

Fetches up to 25 results and randomly selects among top results for variety.

Keeps architecture intentionally simple to prioritize clarity and speed.

## 📦 Build for Production
npm run build

## 🚧 Future Improvements

Persist custom reward categories

Replace manual API key entry with environment configuration

Add sound effects for enhanced celebration

Add reward history

Improve GIF search logic using structured prompts

Optional backend proxy for production security

## 📄 License

MIT

## 🤖 AI Assistance Disclosure

This project was initially generated with assistance from Google AI Studio (Gemini) and subsequently reviewed and modified by the author.
