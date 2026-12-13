# DREAM project website
DREAM Website: https://hakiri.github.io/DREAM/

Static website of the DREAM project (PHC Utique 23G1411): *Distributed Intelligent Networks for Inclusive, Resilient and Adaptive Agriculture in the Mediterranean Basin*.

| File | Page |
| --- | --- |
| `index.html` | Home |
| `project.html` | Vision, objectives, architecture, work packages, work plan, impact |
| `research.html` | Six research lines and results |
| `pilots.html` | Tunisian pilot regions, Ghezala complex, Tekane station |
| `theses.html` | The three PhD theses |
| `publications.html` | Filterable publication list |
| `events.html` | Events, degrees, research stays |
| `consortium.html` | Partners and team |

No build step and no external dependency: push to `main` and GitHub Pages serves it as is.
To add a publication, copy one `<li class="pub">` block in `publications.html` and set `data-year` and `data-axis`
(`connectivity`, `localisation`, `federated`, `trust`, `twins`, `food`).

Map data: Natural Earth via world-atlas. Font: Geologica, SIL Open Font License (`assets/fonts/OFL-Geologica.txt`).
