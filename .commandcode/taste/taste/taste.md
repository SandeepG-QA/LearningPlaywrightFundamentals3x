# Taste
- Expects the README to be kept current: when new files are added, asks the agent to read/understand them and document them in the README properly (not just mention them in passing). Confidence: 0.9
- Routinely wants changes committed AND pushed to the remote (not just left in the working tree) as part of completing a task. Confidence: 0.9
- Prefers new test files scaffolded from the reusable `template/` template (copying its imports and body), placed in sequentially numbered topic folders (e.g. `tests/08_web_Select_Frames_Iframes/`) that continue the existing learning progression. Confidence: 0.6
- Works with GitHub repos (e.g. `SandeepG-QA/LearningPlayWright3X`, `SandeepG-QA/LearningPlaywrightFundamentals3x`) on the `master` branch, alongside local Playwright learning projects. Confidence: 0.5
- Dislikes being blocked on clarifying questions; prefers the agent to state its assumption and proceed when the target is reasonably inferable. Confidence: 0.4
- Prefers code explanations at a beginner level with plain language, everyday analogies, and the line broken into small labeled pieces (e.g. "explain line 6 like 5th grade") rather than dense technical detail; repeats this request across sessions. Confidence: 0.7
- Wants Playwright tests run at a Full HD browser viewport (1920x1080), overriding the default device size (e.g. Desktop Chrome's 1280x720). Confidence: 0.5
