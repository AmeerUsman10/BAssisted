# Spec: Elderly Care & Companion App (Ireland Localization)

## 1. Executive Summary
This application is designed specifically for older adults in Ireland, focusing on simplifying daily tasks, reducing isolation, and providing immediate access to local support and emergency services. The design strictly adheres to accessibility and usability principles for an elderly demographic.

## 2. UI/UX Design Principles (Frontend Design)
The UI/UX must prioritize clarity, predictability, and emotional warmth over complex aesthetics or dense information architecture.

### Typography & Readability
- **Primary Typefaces**: `Inter` (sans-serif) for high legibility, and `Playfair Display` or `Georgia` (serif) cautiously for soft, human touches. 
- **Font Sizes**: Base font sizes must be significantly larger (e.g., `18px` minimum for body content, `24px+` for interactive elements).
- **Contrast**: Maintain WCAG AAA contrast ratios. Avoid light gray text on white backgrounds. Use deep blues, rich grays, and dark greens for text `text-slate-900`, `text-blue-900`.
- **Spacing**: Generous line height (`1.5` or `1.6`) and substantial padding (e.g., `p-6` to `p-10`) around elements to prevent accidental miss-clicks.

### Interactions & Touch Targets
- **Large Touch Targets**: Minimum `64px` height and width for all interactive elements to accommodate reduced motor dexterity.
- **Visual Feedback**: Strong active (`active:scale-95`), hover, and focus states. Clear indications when an action is completed.
- **Architectural Honesty**: Avoid hidden menus (like hamburger menus) or gestures (swipe-to-delete). Use explicit, visible buttons for all actions.
- **Bento Grid Layout**: A highly predictable grid layout with labeled cards instead of nested, deep navigation.

### Color Psychology
- Avoid pure white `#FFFFFF` for the main background to reduce glare. Use soft off-whites like `bg-slate-50` or `bg-amber-50/20`.
- Clear semantic color coding that fits the mental models of older adults:
  - **Red/Rose**: Emergency, immediate attention.
  - **Blue/Indigo**: Medical, reminders, clinical info.
  - **Green/Emerald**: Success/Completed, Family, Social.
  - **Amber/Orange**: Community services, Information.

## 3. Core Modules & Specifications

### A. Emergency SOS & Assistance
- **One-Tap SOS Button**: A massive, unmistakable button. Needs clear confirmation state to avoid panic if mis-tapped, but must execute reliably.
- **Local Emergency Integration**: Immediate dial links for `112` and `999` (Ireland specifics).
- **Send Location**: Feature to dispatch GPS coordinates to designated family members/carers.

### B. Daily Schedule & Medication Reminders
- **AI-Powered Input**: Older adults or their carers can copy-paste a doctor's note or snap a picture, and it automatically extracts structured daily reminders.
- **Simplified Schedule View**: Categorized clearly by "Morning", "Afternoon", and "Evening" rather than exact 24h clock constraints, to match natural daily routines.
- **Bold Check-offs**: Large visual checkmarks to mark tasks as done.

### C. Irish Local Services Directory
- Immediate, un-nested access to essential Irish bodies.
- **HSE**: Services for older people.
- **ALONE**: Support line for loneliness, housing, and general support.
- **Citizens Information**: Legal, financial, and welfare advice.
- **Age Action Ireland**: Driving advocacy and digital literacy support.
- Feature requires quick `href="tel:..."` dialing links and external website links.

### D. Family & Support Contacts
- **Face-First UI**: Prioritize photos or large initials for contacts.
- **Instant Actions**: Easy integration to FaceTime, SMS, or direct dial.

### E. Aisling: AI Companion
- **Persona**: Named "Aisling" (Irish for dream/vision), equipped with a friendly, patient, localized Irish persona. Conversational, empathetic lacking any robotic or overly-technical jargon.
- **Clear Separation**: Distinguish user messages from Aisling's messages using high-contrast bubbles and icons.

## 4. Technical Architecture
- **Framework**: React 18+ (Vite).
- **Styling**: Tailwind CSS with custom thematic variables if necessary.
- **AI Integration**: `@google/genai` using `gemini-2.5-flash` for fast responses and `systemInstruction` fine-tuned to an empathetic, Irish-aware persona.
- **Icons**: `lucide-react` loaded heavily with semantic icons (e.g., `Pill`, `Phone`, `Shield`, `HeartPulse`).

## 5. Execution Plan
1. **App Level Refactoring**: Ensure the main layout follows the Bento UI pattern with large, distinct cards.
2. **Design Language Update**: Enhance the main grid to use softer background tones, bolder and larger texts, and semantic icons.
3. **Module Tweaks**:
   - `RemindersView.tsx`: Enlarge fonts, simplify tabs, add larger touch targets for the AI-input module.
   - `CompanionView.tsx`: Configure AI system instructions for the "Aisling" persona. Ensure conversational UI is readable (larger font sizes, distinct bubbles).
   - `ServicesView.tsx`: Ensure local Irish data is correct and buttons are extra large.
   - `ContactsView.tsx`: Enhance the profile visuals.
   - `EmergencyView.tsx`: Refine the SOS button to be an unmistakable focal point using pulse animations and stark color contrast.
