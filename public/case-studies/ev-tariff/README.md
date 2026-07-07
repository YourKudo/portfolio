# Dynamic EV Tariffs case study — image assets

Drop these files into this folder. They are referenced by
`src/pages/EVTariffCaseStudy.jsx` and appear automatically once present.
Until a file exists, its figure shows a styled placeholder frame (not a
broken-image icon).

| File name                         | Used for                                            |
| --------------------------------- | --------------------------------------------------- |
| `architecture.png`                | Hero — three-agent architecture + feedback loop     |
| `chart-01-hourly.png`             | Inverse hourly demand: Caltech vs Shenzhen          |
| `chart-04-distribution.png`       | Utilization distribution (most hours are off-peak)  |
| `chart-10-revenue.png`            | Revenue-per-session spread under flat pricing       |
| `chart-11-feature-importance.png` | Feature importance after fixing the leak            |
| `chart-12-sensitivity.png`        | Elasticity sensitivity sweep                        |
| `chart-13-monitoring.png`         | KPI trajectories across episodes                    |
| `project-reference.pdf`           | (optional) linked from the footer "Full Write-up"   |

Tips:
- Export charts at ~1600px wide for a crisp display on retina screens.
- Names must match exactly (case-sensitive on deploy).
