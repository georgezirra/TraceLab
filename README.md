# TraceLab Digital Forensics

Five beginner practicals use one fictional inventory case. All browser activities run locally. The desktop exercises require FTK Imager and Autopsy on Windows.

| Day | Activity | Tool |
| --- | --- | --- |
| 1 | Document authority and custody | Browser |
| 2 | Copy the raw image and compare SHA-256 digests | FTK Imager and browser |
| 3 | Recover a deleted memo | Autopsy |
| 4 | Reconstruct the UTC timeline | Autopsy |
| 5 | Review notes and export a report | Browser |

## GitHub hosting

Extract the project ZIP. Put the extracted contents directly in the repository root on main. Keep DF01.zip intact. No build step is required.

Personal GitHub Pages sites are public. Enable Pages only if public access to all course and evidence files is intended. For private publishing, confirm eligibility and access restrictions with your GitHub Enterprise Cloud organisation before enabling Pages.

For public publication, open Settings → Pages → Deploy from a branch. Choose main and / (root), save, and follow the published link once deployment finishes.

## Run locally

From the extracted folder run `py -m http.server 8000 --bind 127.0.0.1` on Windows with Python installed. Open http://127.0.0.1:8000/ in your browser. Use HTTPS or localhost for the browser hash exercise.

## Privacy and safety

Use only the supplied synthetic disk images. Never mount them or write them to physical devices. Progress and case notes are saved per browser and origin. Export notes before changing sites. No credentials, student records or real evidence belong in the repository.

## Maintenance

The site is self-contained. The Python scripts are optional source generators. Running evidence.py overwrites the synthetic samples, manifest, hash constants and archive. Keep the manifest displayed in app.js in sync if you change the evidence. Redirect art.py output to drive.svg to rebuild the illustration.
