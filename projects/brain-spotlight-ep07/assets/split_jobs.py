import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(ROOT, "job.json"), encoding="utf-8") as f:
    j = json.load(f)

steps = j["steps"]
groups = [
    ("job1", steps[0:8]),
    ("job2", steps[8:17]),
    ("job3", steps[17:25]),
]
for name, sub in groups:
    d = os.path.join(ROOT, name)
    os.makedirs(d, exist_ok=True)
    out = dict(j)
    out["steps"] = sub
    with open(os.path.join(d, "job.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
    print(f"{name}: {len(sub)} steps")
