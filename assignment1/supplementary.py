"""Supplementary analysis: (a) robustness of the main result across seeds,
(b) the hard pair versicolor-vs-virginica where the choice of K actually matters."""
import numpy as np
from sklearn.datasets import load_iris

iris = load_iris()
X, y = iris.data, iris.target

def knn_predict(Xtr, ytr, Xte, K):
    preds = []
    for x in Xte:
        d = np.sqrt(np.sum((Xtr - x) ** 2, axis=1))
        nn = np.argsort(d)[:K]
        vals, counts = np.unique(ytr[nn], return_counts=True)
        preds.append(vals[np.argmax(counts)])
    return np.array(preds)

def run(mask, seed):
    Xs, ys = X[mask], y[mask]
    rng = np.random.default_rng(seed)
    i0, i1 = np.where(ys == ys.min())[0], np.where(ys == ys.max())[0]
    te = np.sort(np.concatenate([rng.choice(i0, 15, replace=False),
                                 rng.choice(i1, 15, replace=False)]))
    tr = np.sort(np.setdiff1d(np.arange(len(ys)), te))
    return {K: float(np.mean(knn_predict(Xs[tr], ys[tr], Xs[te], K) == ys[te]))
            for K in (1, 3, 5, 7)}

print("== Main task (setosa vs versicolor), accuracy per K across 10 seeds ==")
m_main = y <= 1
for seed in range(10):
    r = run(m_main, seed)
    print(f"seed {seed}: " + "  ".join(f"K={K}:{v:.3f}" for K, v in r.items()))

print("\n== Supplementary hard pair (versicolor vs virginica), seed 42 ==")
m_hard = y >= 1
r = run(m_hard, 42)
for K, v in r.items():
    print(f"K={K}: accuracy={v:.4f} ({int(v*30)}/30)")
print("\n== Hard pair across 10 seeds (mean accuracy) ==")
accs = {K: [] for K in (1, 3, 5, 7)}
for seed in range(10):
    r = run(m_hard, seed)
    for K in accs: accs[K].append(r[K])
for K, v in accs.items():
    print(f"K={K}: mean={np.mean(v):.3f}  min={np.min(v):.3f}  max={np.max(v):.3f}")
