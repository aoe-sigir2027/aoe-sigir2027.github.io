# AOE@SIGIR 2027 Workshop Website

Website for the Workshop on Agent-in-the-Loop Optimization for E-commerce AI Systems (AOE) at SIGIR 2027.

## Content source

The research scope, submission requirements, and program are based on `../paper/main-sigir2027.tex` and its `aoe@sigir2027/Section/` inputs at proposal commit `3497c68`.

The invited-speaker pages list Chao Huang (The University of Hong Kong) and Qilin Qi (Amazon). Their professional titles follow the linked institutional profiles. Portrait attribution is recorded in `assets/photo-sources.txt`. The eight-session afternoon agenda follows the proposal. All submission types use 4–8 pages excluding references and double-blind review.

The separate `../website/` checkout is the archived WSDM website and is not the deployment source for this SIGIR site.

## Status and dates

The workshop day is July 23, 2027, following the official [SIGIR 2027 workshop schedule](https://sigir2027.org/pages/submit-workshops.html). The AOE proposal gives April 17 for paper submissions and May 21 for author notification. Paper deadlines use AoE. Program times are local to San Jose (PDT, UTC−7).

See `../paper/README.md` for the separate proposal timeline and outstanding proposal requirements. [SIGIR 2027](https://sigir2027.org/) lists San Jose, California, USA as the host city.

## Local preview

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000. The static site has no build step.

## GitHub migration

Organization and repository renamed successfully: `aoe-sigir2027/aoe-sigir2027.github.io`.
Local `origin`: `git@github.com:aoe-sigir2027/aoe-sigir2027.github.io.git`.
Site URL: https://aoe-sigir2027.github.io/

Publication configuration: public repository, with GitHub Pages serving `main` from the repository root. The site is static; `.nojekyll` disables unnecessary Jekyll processing. The program matches the proposal, and all submission types use 4–8 pages excluding references.

The homepage uses an animated SVG of San Pedro Square Market to illustrate the Interaction Loop, System Optimization Loop, and Agent–Environment Loop. The research tabs link to RecBot, NOVA, and RecoWorld, examples cited in the SIGIR proposal. Each tab lets readers explore the mechanism described in its source paper. The homepage award seal links to the selection criteria in the call for papers. See `assets/photo-sources.txt` for the visual reference and `assets/font-license.txt` for the site fonts.
