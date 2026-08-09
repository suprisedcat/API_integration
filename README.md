# Activity 11 — Fetch Weather

> **🛠️ Stack for this lesson** — Expo SDK 54 / React Native 0.79 · runs in Expo Go on a real phone.
> 📥 Template: [/learn/m1/template/activity-11-fetch-weather](/learn/m1/template/activity-11-fetch-weather)

A weather lookup app that takes a city name, calls a real HTTP API, and renders the response. The input, button, weather card, loading spinner, and error component are all wired up — you'll write the fetch + transform layer in `WeatherAPI.js` and the loading/error state plumbing in `App.js` so the screen reflects what the network is doing.

**Time:** ~90 minutes · **Concept:** Concept 11 — API Integration and Async UI

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | Build the URL, fetch the city's weather, and reduce the JSON to the simple shape the card expects | `services/WeatherAPI.js` |
| 2 | Toggle the loading spinner before/after the fetch so the user sees something happening | `App.js` |
| 3 | Catch failures and show a clear, retryable error message | `App.js` |

The transform target is a plain object: `{ temperature, condition, description, humidity, windSpeed }`. Use `Math.round` for temperature. The full API response shape is documented in `services/WeatherAPI.js`.

## Run It

```bash
npm install --legacy-peer-deps
npx expo start
```

Scan the QR code with **Expo Go** on a phone that's on the same Wi-Fi as your computer, or press `w` to preview in a browser.

## Verify

Your activity is done when, on a real device:

- [ ] Submitting "London" (or any real city) shows a brief loading spinner, then a weather card with temperature, condition, humidity, and wind speed.
- [ ] The temperature is rendered as a whole number, not "22.5".
- [ ] Submitting nonsense like "asdf" shows a friendly "City not found" message with a Retry button.
- [ ] Tapping Retry from the error screen runs the request again.
- [ ] Turning off Wi-Fi mid-request surfaces a network error instead of crashing.
- [ ] The empty state ("Enter a city above…") only shows when there's no weather, no loading, and no error.

## Stretch

Pick one and write what you tried in your reflection:
- Persist the last successful city + result with AsyncStorage so reload shows it instantly.
- Add a unit toggle (°C ↔ °F) without re-fetching — convert the cached temperature.
- Show a 5-day forecast row by switching to the `/forecast` endpoint and rendering a horizontal FlatList.

## 📱 Device Evidence (required, 30% of grade)

You'll only get full marks if the activity runs on a real device — not just Expo's web preview or simulator.

Submit a `device-evidence/` folder containing:

> **📓 Where this lives now:** open your lesson note for this activity.
> Click **Take Notes** at the top of the lesson page if you don't already have a note —
> it creates one titled `<Lesson title> — <COURSE>` with a scaffold pre-filled from
> the lesson headings. Add an H2 section titled **`Device Notes`** to that note and put
> your work there. The note persists across devices and is queryable by the AI Tutor.
>
> 💡 **Tip:** open the AI Tutor while viewing your note and ask
> *"help me draft my Device Notes for this activity"*. The Tutor will append a draft to your note;
> you can drag it into the **Device Notes** section if it lands elsewhere.

1. **`screenshot-portrait.png`** — One full-screen screenshot from your real device, portrait orientation, with the device's status bar visible (so the clock + battery prove it's a real device).
2. **`recording.mp4`** — 30–60 second screen recording showing the network request happening: loading state visible, success state, and error state (turn off Wi-Fi mid-recording to capture the failure path). Use iOS Screen Recording (Control Center → ⏺) or Android `adb shell screenrecord`.
3. **Device Notes in your lesson note** — instead of a local `DEVICE-NOTES.md` file, add an H2 section titled **`Device Notes`** to your lesson note (click **Take Notes** at the top of the lesson page if you don't have a note yet). Cover, in 80–150 words:
   - What device did you test on? (model + OS version)
   - What worked first try?
   - What broke, and what error message did you see? (Quote the exact error.)
   - What did you only notice on a real device that you'd have missed in the simulator?

Grading: 70% feature works in code, 30% device evidence. "I tested in Expo Go web" is not device evidence.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a bug you hit, a syntax quirk, a way the simulator and real device differ.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — a test you ran, a screenshot you took, a behavior you watched on the device.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/m1/certification](/learn/m1/certification)** and submit your activity link. Include 1–2 screenshots of the running app on your device.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
