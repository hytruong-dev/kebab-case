import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(ROOT, "job.json"), encoding="utf-8") as f:
    base = json.load(f)

steps = base["steps"]
# Split 24 steps: job1 (0..8), job2a (8..12 on 9333 fresh), job2b (12..16 on 9335), job3 (16..24)
slices = {
    "job1": (steps[0:8], None),
    "job2a": (steps[8:12], None),
    "job2b": (steps[12:16], "https://gemini.google.com/app/cc79556feb11ddfe"),
    "job3": (steps[16:24], None),
}
for name, (part, chat) in slices.items():
    jdir = os.path.join(ROOT, name)
    os.makedirs(jdir, exist_ok=True)
    sub = dict(base)
    sub["steps"] = part
    sub["chat"] = chat
    with open(os.path.join(jdir, "job.json"), "w", encoding="utf-8") as f:
        json.dump(sub, f, ensure_ascii=False, indent=1)
    print(f"{name}: {len(part)} steps ({[s[0] for s in part]})")

tl_path = os.path.join(os.path.dirname(ROOT), "audio/timeline.json")
if os.path.exists(tl_path):
    with open(tl_path, encoding="utf-8") as f:
        tl = json.load(f)
    print("\n--- EXACT CHAPTER TIMESTAMPS ---")
    for x in tl["items"]:
        if x["first"]:
            s_tot = round(x["start"])
            print(f"{x['chapter']} ({x['chapterTitle']}): {s_tot // 60}:{s_tot % 60:02d} (exact {x['start']:.2f}s)")
    print(f"TOTAL AUDIO: {tl['total']:.2f}s (expected MP4 ~{tl['total'] + 1.5:.2f}s)")
