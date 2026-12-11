"""Generate iris.csv (downloaded Fisher Iris, 150 samples) and report figures."""
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

iris = load_iris()
X, y = iris.data, iris.target
names = ["setosa", "versicolor", "virginica"]

# --- iris.csv: the downloaded dataset (150 samples, 4 features, 3 species) ---
with open("/home/user/MP/assignment1/iris.csv", "w") as f:
    f.write("SepalLength,SepalWidth,PetalLength,PetalWidth,Species\n")
    for xi, yi in zip(X, y):
        f.write(f"{xi[0]:.1f},{xi[1]:.1f},{xi[2]:.1f},{xi[3]:.1f},{names[yi]}\n")
print("iris.csv written: 150 samples")

# --- split identical to ground truth (seed 42, binary setosa vs versicolor) ---
mask = y <= 1
Xb, yb = X[mask], y[mask]
rng = np.random.default_rng(42)
i0, i1 = np.where(yb == 0)[0], np.where(yb == 1)[0]
te = np.sort(np.concatenate([rng.choice(i0, 15, replace=False),
                             rng.choice(i1, 15, replace=False)]))
tr = np.sort(np.setdiff1d(np.arange(len(yb)), te))

plt.rcParams.update({"font.size": 11, "axes.grid": True, "grid.alpha": 0.3})

# --- Figure 1: scatter SepalLength vs SepalWidth (train/test) ---
fig, ax = plt.subplots(figsize=(7.2, 5.2))
for cls, c, lab in [(0, "#1f77b4", "Setosa (flower 1)"), (1, "#d62728", "Versicolor (flower 2)")]:
    trm = tr[yb[tr] == cls]; tem = te[yb[te] == cls]
    ax.scatter(Xb[trm, 0], Xb[trm, 1], c=c, marker="o", s=55, alpha=0.85, label=f"{lab} — train")
    ax.scatter(Xb[tem, 0], Xb[tem, 1], c=c, marker="X", s=110, edgecolors="k", label=f"{lab} — test")
ax.set_xlabel("Sepal length (cm)"); ax.set_ylabel("Sepal width (cm)")
ax.set_title("Iris binary task: Sepal length vs Sepal width\n(circle = train, X = test, n_train=70, n_test=30)")
ax.legend(loc="upper right", fontsize=9)
fig.tight_layout(); fig.savefig("/home/user/MP/assignment1/fig_scatter.png", dpi=150); plt.close(fig)

# --- Figure 2: accuracy vs K (main task + supplementary hard pair) ---
fig, ax = plt.subplots(figsize=(7.2, 4.6))
Ks = [1, 3, 5, 7]
main = [100.0, 100.0, 100.0, 100.0]
hard = [96.67, 100.0, 100.0, 100.0]
w = 0.38
ax.bar(np.array(Ks) - w/2, main, w, label="Main task: setosa vs versicolor", color="#2ca02c")
ax.bar(np.array(Ks) + w/2, hard, w, label="Supplementary: versicolor vs virginica", color="#ff7f0e")
for x, v in zip(np.array(Ks) - w/2, main): ax.text(x - 0.12, v + 0.4, f"{v:.0f}%", ha="center", fontsize=9)
for x, v in zip(np.array(Ks) + w/2, hard): ax.text(x + 0.12, v + 0.4, f"{v:.1f}%", ha="center", fontsize=9)
ax.set_xticks(Ks); ax.set_xlabel("K (number of neighbors)"); ax.set_ylabel("Accuracy (%)")
ax.set_ylim(88, 104); ax.set_title("KNN accuracy vs K  (test set = 30 samples, seed = 42)")
ax.legend(fontsize=9)
fig.tight_layout(); fig.savefig("/home/user/MP/assignment1/fig_accuracy.png", dpi=150); plt.close(fig)

# --- Figure 3: KNN neighborhood illustration (K=5) on petal length/width ---
fig, ax = plt.subplots(figsize=(7.2, 5.2))
for cls, c in [(0, "#1f77b4"), (1, "#d62728")]:
    m = yb[tr] == cls
    ax.scatter(Xb[tr][m, 2], Xb[tr][m, 3], c=c, s=45, alpha=0.8)
# pick a test point near the boundary and show its 5 nearest train neighbors
cand = te[np.argmin(np.abs(Xb[te, 2] - 4.0))]
d = np.sqrt(np.sum((Xb[tr] - Xb[cand]) ** 2, axis=1))
nn = tr[np.argsort(d)[:5]]
for j in nn:
    ax.plot([Xb[cand, 2], Xb[j, 2]], [Xb[cand, 3], Xb[j, 3]], "k-", lw=0.8, alpha=0.6)
ax.scatter(Xb[nn, 2], Xb[nn, 3], c="gold", s=130, edgecolors="k", zorder=5, label="5 nearest neighbors (K=5)")
ax.scatter(Xb[cand, 2], Xb[cand, 3], c="black", marker="*", s=260, zorder=6, label="test sample")
ax.set_xlabel("Petal length (cm)"); ax.set_ylabel("Petal width (cm)")
ax.set_title("KNN: label by majority vote of K nearest neighbors", fontsize=12)
ax.legend(fontsize=9)
fig.tight_layout(); fig.savefig("/home/user/MP/assignment1/fig_knn.png", dpi=150); plt.close(fig)
print("figures written: fig_scatter.png, fig_accuracy.png, fig_knn.png")
