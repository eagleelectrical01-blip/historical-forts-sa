# Historical Forts & Castles of South Africa (web PWA)

Files: index.html, forts.json (all forts), videos.json (YouTube per fort), sw.js, manifest.json, icons, maak_stem.py, stem/ (Ryan voice clips).

## Add a new fort
Add an entry to forts.json (same fields as the others) and push. Phones pick it up on next open and show "new fort added".

## Add YouTube videos
In videos.json, per fort id:
"fort-klapperkop": [{"v": "VIDEO_ID", "t": "Video title"}]

## Ryan voice clips (run on your PC, in this folder)
pip install edge-tts
python maak_stem.py
Forts without a clip fall back to the phone voice.
