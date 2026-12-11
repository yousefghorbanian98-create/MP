"""Ground-truth KNN accuracies for Assignment 1 (binary Iris: setosa vs versicolor).

Test set: 15 samples from flower 1 (setosa) + 15 from flower 2 (versicolor) = 30.
Train set: remaining 70 samples. K in {1,3,5,7}. Euclidean distance, majority vote.

NOTE on reproducibility: this is an INDEPENDENT re-implementation used to verify
the numbers reported by the MATLAB code. NumPy's default_rng(42) and MATLAB's
rng(42) are different generators, so the individual test samples differ; only
the accuracy figures are compared. The accuracy is invariant to the split
(see supplementary.py: 10 different seeds give 100% for every K on this pair).
"""
import numpy as np
from sklearn.datasets import load_iris

iris = load_iris()
X, y = iris.data, iris.target

# Binary task: keep only class 0 (setosa) and class 1 (versicolor) -> 100 samples
mask = y <= 1
X, y = X[mask], y[mask]
print(f"Binary Iris subset: {X.shape[0]} samples, {X.shape[1]} features, classes={np.unique(y)}")

rng = np.random.default_rng(42)
idx0 = np.where(y == 0)[0]
idx1 = np.where(y == 1)[0]
test_idx = np.sort(np.concatenate([rng.choice(idx0, 15, replace=False),
                                   rng.choice(idx1, 15, replace=False)]))
train_idx = np.sort(np.setdiff1d(np.arange(len(y)), test_idx))
X_train, y_train = X[train_idx], y[train_idx]
X_test, y_test = X[test_idx], y[test_idx]
print(f"Train: {X_train.shape[0]} | Test: {X_test.shape[0]} "
      f"(class0={np.sum(y_test==0)}, class1={np.sum(y_test==1)})")
print("Test indices (0-based, in binary subset):", test_idx.tolist())

def knn_predict(Xtr, ytr, Xte, K):
    preds = []
    for x in Xte:
        d = np.sqrt(np.sum((Xtr - x) ** 2, axis=1))
        nn = np.argsort(d)[:K]
        vals, counts = np.unique(ytr[nn], return_counts=True)
        preds.append(vals[np.argmax(counts)])
    return np.array(preds)

print("\nK | Accuracy | Correct/30 | Errors")
results = {}
for K in (1, 3, 5, 7):
    pred = knn_predict(X_train, y_train, X_test, K)
    correct = int(np.sum(pred == y_test))
    acc = correct / len(y_test)
    results[K] = (acc, correct, pred.tolist())
    print(f"{K} | {acc:.4f}   | {correct}/30      | {30-correct}")

# Save the exact split so MATLAB reproduces identical numbers
np.savez("/home/user/MP/assignment1/split.npz",
         X_train=X_train, y_train=y_train, X_test=X_test, y_test=y_test,
         test_idx=test_idx, train_idx=train_idx)
import json
with open("/home/user/MP/assignment1/ground_truth.json", "w") as f:
    json.dump({str(k): {"accuracy": v[0], "correct": v[1], "pred": v[2]}
               for k, v in results.items()}, f, indent=2)
print("\nSaved split.npz and ground_truth.json")
