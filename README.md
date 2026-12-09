# RG-DINO

**Robust Visual Grounding with Noisy Referring Expressions and Bounding Boxes**

Haoran Zhu, Wen Yang, Chang Xu, Ruixiang Zhang, Chengfeng Liu, Fang Xu, and Gui-Song Xia · Wuhan University and EPFL

[Project homepage](https://zhuhaoraneis.github.io/RGDINO/) · [Paper](paper.pdf) · [Appendix](appendix.pdf)

RG-DINO addresses inaccurate referring expressions and bounding boxes in visual grounding. It uses encoder-selected visual priors to refine text representations, causal verification to encourage use of target-related evidence, and prediction-guided multiple-instance learning to refine noisy boxes during training.

- **Benchmark:** Seven datasets spanning satellite imagery, UAV imagery, medical imaging, agriculture, autonomous driving, and industry.
- **Mixed noise:** On DIOR-RSVG with 40% mixed training noise, RG-DINO improves Pr@0.5 from 71.58% to 77.98% (+6.40 percentage points).
- **Natural noise:** On RefCOCO+ testA, RG-DINO improves Pr@0.5 from 37.11% to 39.21% (+2.10 percentage points) compared with Grounding DINO trained on the original annotations.

![Overview of prior-guided text correction and prior-guided box correction](rgdino-framework.webp)

The project page includes a seven-dataset comparison and BibTeX. Code and data release is planned.

## Project website

The site runs as static HTML, CSS, and JavaScript. Open `index.html` for a local preview. The GitHub Pages publishing source is the root of the `main` branch.
