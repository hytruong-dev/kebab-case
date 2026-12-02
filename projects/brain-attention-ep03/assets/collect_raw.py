import glob, os, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "raw")
os.makedirs(RAW, exist_ok=True)
count = 0
for jdir in ("job1/raw", "job2a/raw", "job2b/raw", "job3/raw"):
    for src in glob.glob(os.path.join(ROOT, jdir, "*.png")):
        dst = os.path.join(RAW, os.path.basename(src))
        shutil.copy2(src, dst)
        count += 1
print(f"Collected {count} raw assets -> {RAW}")
