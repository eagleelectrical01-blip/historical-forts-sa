"""Make the Ryan (en-GB-RyanNeural) read-aloud clips for each fort's History text.
Run on your PC in the repo folder:  python maak_stem.py
Only creates clips that don't exist yet; use --all to redo every clip.
Summaries only - full Wikipedia articles stay on the phone voice."""
import asyncio, json, os, sys
import edge_tts
VOICE = "en-GB-RyanNeural"
async def main():
    forts = json.load(open("forts.json", encoding="utf-8"))["forts"]
    os.makedirs("stem", exist_ok=True)
    redo = "--all" in sys.argv
    for f in forts:
        out = os.path.join("stem", f["id"] + ".mp3")
        if os.path.exists(out) and not redo:
            continue
        text = f'{f["name"]}. {f["place"]}. Built {f["built"].replace("–", " to ")}. {f["desc"]}'
        text = text.replace("(Location approximate.)", "")
        await edge_tts.Communicate(text, VOICE, rate="-3%").save(out)
        print("made", out)
asyncio.run(main())
