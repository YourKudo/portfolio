# CRNN CAPTCHA case study — image assets

Drop these files into this folder. They are referenced by
`src/pages/CaptchaCRNNCaseStudy.jsx` and appear automatically once present.
Until a file exists, its figure shows a styled placeholder frame (not a
broken-image icon).

| File name               | Used for                                              |
| ----------------------- | ----------------------------------------------------- |
| `crnn-architecture.svg` | Architecture diagram (CNN → BiLSTM → CTC)             |
| `crnn-results.png`      | Training/validation loss + CER curves, sample preds   |

Tips:
- `crnn-architecture` is expected as `.svg` (vector — stays crisp at any size).
  To use a PNG instead, change the `src` in `CaptchaCRNNCaseStudy.jsx`.
- Export `crnn-results.png` at ~1600px wide for a sharp display.
- Names must match exactly (case-sensitive on deploy).
