#!/usr/bin/env python3
"""import_cycles — چرخهٔ import را بدون نصب هیچ وابستگی‌ای پیدا می‌کند.

`eslint-plugin-import` در این پروژه نصب نیست و افزودنش یک وابستگی تازه است؛
این اسکریپت همان سنجش را با پارس‌کردن importهای نسبی انجام می‌دهد و فقط
**می‌شمارد**. اگر مالک بخواهد به گیت تبدیل شود، قاعدهٔ `import/no-cycle` در
eslint راه رسمی است.

استفاده:
    python3 scripts/quality/import_cycles.py          # خلاصه + تا ۱۰ چرخه
    python3 scripts/quality/import_cycles.py --json
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

IMPORT_RE = re.compile(r"""(?:from\s+|import\s+)["'](\.[^"']+)["']""")
EXTS = (".ts", ".tsx", ".js", ".jsx")


def resolve(spec: str, origin: Path, root: Path) -> Path | None:
    base = (origin.parent / spec).resolve()
    candidates = [base] + [Path(str(base) + ext) for ext in EXTS]
    candidates += [base / f"index{ext}" for ext in EXTS]
    for candidate in candidates:
        if candidate.is_file() and root in candidate.parents:
            return candidate
    return None


def build_graph(root: Path) -> dict[Path, list[Path]]:
    graph: dict[Path, list[Path]] = {}
    for path in sorted(list(root.rglob("*.ts")) + list(root.rglob("*.tsx"))):
        text = path.read_text(encoding="utf-8", errors="ignore")
        targets = []
        for spec in IMPORT_RE.findall(text):
            target = resolve(spec, path, root)
            if target is not None:
                targets.append(target)
        graph[path] = targets
    return graph


def find_cycles(graph: dict[Path, list[Path]], root: Path, limit: int = 200) -> list[list[str]]:
    """Tarjan SCC — هر مؤلفهٔ با بیش از یک گره (یا خودحلقه) یک چرخه است."""
    index: dict[Path, int] = {}
    low: dict[Path, int] = {}
    stack: list[Path] = []
    on_stack: set[Path] = set()
    counter = [0]
    sccs: list[list[Path]] = []

    def strongconnect(node: Path) -> None:
        index[node] = low[node] = counter[0]
        counter[0] += 1
        stack.append(node)
        on_stack.add(node)
        for nxt in graph.get(node, []):
            if nxt not in index:
                strongconnect(nxt)
                low[node] = min(low[node], low[nxt])
            elif nxt in on_stack:
                low[node] = min(low[node], index[nxt])
        if low[node] == index[node]:
            component = []
            while True:
                w = stack.pop()
                on_stack.discard(w)
                component.append(w)
                if w == node:
                    break
            if len(component) > 1 or node in graph.get(node, []):
                sccs.append(component)

    sys.setrecursionlimit(10000)
    for node in graph:
        if node not in index:
            strongconnect(node)

    cycles = []
    for component in sccs[:limit]:
        members = sorted(p.relative_to(root).as_posix() for p in component)
        cycles.append(members)
    return cycles


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="چرخهٔ import (فقط گزارش)")
    parser.add_argument("--src", default=None)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    root_repo = Path(__file__).resolve().parents[2]
    src = Path(args.src) if args.src else root_repo / "mp-app/studio/src"
    if not src.is_dir():
        print(f"❌ مسیر نیست: {src}", file=sys.stderr)
        return 2

    graph = build_graph(src)
    edges = sum(len(v) for v in graph.values())
    cycles = find_cycles(graph, src)

    if args.json:
        print(
            json.dumps(
                {"root": str(src), "modules": len(graph), "edges": edges, "cycles": cycles},
                ensure_ascii=False,
                indent=2,
            )
        )
    else:
        print(f"import_cycles · {src}")
        print(f"ماژول: {len(graph)} · یال نسبی: {edges} · چرخه: {len(cycles)}")
        for cycle in cycles[:10]:
            print("  ♻ " + " → ".join(cycle))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
