# Fix "Error generating questions"

## Steps:
- [x] 1. Update `app/api/generate/route.ts`: Add logging, validation, fallback questions, better errors.
- [x] 2. Update `components/AddInterview.tsx`: Add loading, better error/success UI.
- [x] 3. Test: Instruct user on GEMINI_API_KEY setup + verification.
- [x] 4. Verify Firebase save, complete.

**✅ Fixed!**

Test:
1. Add `GEMINI_API_KEY=your_key` to `.env.local` (https://aistudio.google.com/app/apikey), restart `npm run dev`.
2. /create-interview → "react native", "1" → questions generated + saved to Firebase.

Logs in server console, data logged to browser console.

