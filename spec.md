# Alpha Lines

## Current State
App has Internet Identity auth, input XSS validation (strips < > backticks), 500-char limit, privacy policy modal. AI chat via UMAIChat.tsx component. index.html has basic meta tags.

## Requested Changes (Diff)

### Add
- Client-side rate limiting: max 10 AI chat messages per minute, with visual cooldown indicator
- Content Security Policy (CSP) meta tag in index.html
- X-Frame-Options, X-Content-Type-Options meta tags
- Referrer-Policy meta tag
- API request deduplication guard (prevent double-sending same message)
- Bot detection heuristic: if messages come faster than 800ms apart, show a CAPTCHA-style "Are you human?" confirmation before proceeding
- Security status indicator in the app (small badge showing "Secured by Internet Identity + CSP")

### Modify
- index.html: add security-related meta tags (CSP, X-Frame-Options equivalent via meta, referrer policy)
- UMAIChat.tsx: add rate limiting logic (track timestamps of last 10 messages, block if > 10 in 60s window) with countdown timer shown to user, add bot detection heuristic, add deduplication guard

### Remove
- Nothing

## Implementation Plan
1. Update index.html with CSP and security meta tags
2. Create a useRateLimit hook (inline in UMAIChat or as small util) tracking message timestamps
3. Add bot-speed detection: if two messages are sent < 800ms apart, show inline warning "Slow down! Are you a bot?" with a 3-second wait
4. Add deduplication: track lastSentMessage, block sending identical consecutive messages
5. Show rate limit countdown in chat input area when limit is hit
6. Add small security badge on home screen footer area
