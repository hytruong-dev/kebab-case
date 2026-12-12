import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(ROOT, "job.json"), encoding="utf-8") as f:
    j = json.load(f)

steps = j["steps"]
n = len(steps)
a = n // 3
b = (2 * n) // 3
groups = [
    ("job1", steps[0:a]),
    ("job2", steps[a:b]),
    ("job3", steps[b:]),
]
for name, sub in groups:
    d = os.path.join(ROOT, name)
    os.makedirs(d, exist_ok=True)
    out = dict(j)
    out["steps"] = sub
    with open(os.path.join(d, "job.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
    print(f"{name}: {len(sub)} steps")
