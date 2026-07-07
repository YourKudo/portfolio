# Delhivery case study — image assets

Drop the following files into this folder. They are referenced by
`src/pages/DelhiveryCaseStudy.jsx` and will appear automatically once present.
Until a file exists, its figure shows a styled placeholder frame (not a broken
image icon).

| File name                | Used for                                            |
| ------------------------ | --------------------------------------------------- |
| `hero-network.png`       | Hero — full network graph (1,590 facilities)        |
| `pareto-chart.png`       | Pareto chart — breach concentration                 |
| `architecture.png`       | Five-phase architecture diagram                     |
| `top-hubs-network.png`   | Top 30 hubs by breach contribution                  |
| `betweenness-scatter.png`| Betweenness vs breach contribution scatter          |
| `model-comparison.png`   | OSRM vs baseline vs graph model comparison          |
| `strategy-memo.pdf`      | (optional) linked from the footer "Strategy Memo"   |

Tips:
- Export charts at ~1600px wide for crisp display on retina screens.
- PNG is fine; for big photos prefer WebP/JPG to keep the page light.
- Names must match exactly (case-sensitive on deploy).
