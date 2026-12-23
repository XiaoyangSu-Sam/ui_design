"""Preview or install the four bundled UI skills. Requires Python 3.9+."""

import argparse
import os
from pathlib import Path
import re
import stat
import sys


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "skills"
SKILLS = ("ui-design-decisions", "ui-design-language", "frontend-design", "impeccable")
GALLERY = Path("ui-design-language/assets/index.html")
LAUNCHER = Path("impeccable/scripts/impeccable")


def kind(path):
    """Never follow links, including broken symlinks and Windows junctions."""
    try:
        info = path.lstat()
    except FileNotFoundError:
        return "missing"
    if os.name == "nt" and info.st_file_attributes & stat.FILE_ATTRIBUTE_REPARSE_POINT:
        return "other"
    if stat.S_ISDIR(info.st_mode):
        return "directory"
    if stat.S_ISREG(info.st_mode):
        return "file"
    return "other"


def read_bundle():
    """Validate and read only listed files before creating anything."""
    manifest = ROOT / "skills-manifest.txt"
    if kind(manifest) != "file" or kind(SOURCE) != "directory":
        raise ValueError("Expected skills-manifest.txt and skills/ next to install.py.")
    bundle = {name: {} for name in SKILLS}
    for line in manifest.read_text(encoding="utf-8").splitlines():
        name, *parts = line.split("/")
        if name not in bundle or not parts or not all(
            re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9_.-]*", part) for part in parts
        ):
            raise ValueError(f"Invalid manifest path: {line!r}")
        entries = bundle[name]
        file = Path(*parts)
        base = SOURCE / name
        # Parents come first. None represents a directory, bytes represent a file.
        for folder in reversed(file.parents):
            if folder not in entries:
                if kind(base / folder) != "directory":
                    raise ValueError(f"Expected a regular directory: {base / folder}")
                entries[folder] = None
        if file in entries or kind(base / file) != "file":
            raise ValueError(f"Duplicate, missing or unsafe file: {line}")
        entries[file] = (base / file).read_bytes()
    required = [Path(name) / "SKILL.md" for name in SKILLS] + [GALLERY, LAUNCHER]
    for path in required:
        name = path.parts[0]
        if bundle[name].get(path.relative_to(name)) is None:
            raise ValueError(f"Missing required file: {path}")
    for entries in bundle.values():
        # Only make the skill discoverable once its resources have been written.
        entries[Path("SKILL.md")] = entries.pop(Path("SKILL.md"))
    return bundle


def identical(dest, entries):
    for rel, data in entries.items():
        path = dest / rel
        if data is None:
            if kind(path) != "directory" or any(
                child.relative_to(dest) not in entries for child in path.iterdir()
            ):
                return False
        elif kind(path) != "file" or path.stat().st_size != len(data):
            return False
        elif path.read_bytes() != data:
            return False
        elif os.name == "posix" and Path(dest.name) / rel == LAUNCHER:
            if not path.stat().st_mode & stat.S_IXUSR:
                return False
    return True


def create_skill(dest, entries):
    # Exclusive creation also protects against a second installer running concurrently.
    for rel, data in entries.items():
        path = dest / rel
        if data is None:
            path.mkdir()
        else:
            with path.open("xb") as stream:
                stream.write(data)
            if os.name == "posix" and Path(dest.name) / rel == LAUNCHER:
                path.chmod(path.stat().st_mode | stat.S_IXUSR)


def main():
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument(
        "--codex", action="store_true", help="Use $CODEX_HOME/skills or ~/.codex/skills"
    )
    group.add_argument("--target", metavar="PATH", help="Use this skills directory directly")
    parser.add_argument(
        "--apply", action="store_true", help="Install missing skills (default: preview)"
    )
    args = parser.parse_args()
    if args.target == "":
        parser.error("--target requires a non-empty path")
    if args.codex:
        target = Path(os.environ.get("CODEX_HOME") or "~/.codex") / "skills"
    else:
        target = Path(args.target)
    target = target.expanduser().resolve()
    if target.is_relative_to(SOURCE) or kind(target) not in ("missing", "directory"):
        raise ValueError(f"Choose a skills directory outside the bundled skills/: {target}")

    bundle = read_bundle()
    print("Install" if args.apply else "Preview (no changes)", "->", target)
    if args.apply:
        target.mkdir(parents=True, exist_ok=True)
    conflict = failed = False
    gallery = SOURCE / GALLERY
    for name, entries in bundle.items():
        dest = target / name
        try:
            if kind(dest) != "missing":
                if not identical(dest, entries):
                    print("Skipped (conflict):", dest)
                    conflict = True
                    continue
                print("Unchanged (identical):", dest)
            elif args.apply:
                create_skill(dest, entries)
                print("Installed:", dest)
            else:
                print("Would install:", dest)
                continue
            if name == GALLERY.parts[0]:
                gallery = target / GALLERY
        except OSError as exc:
            print(f"Error for {dest}: {exc}", file=sys.stderr)
            failed = True
    label = "Gallery (source copy)" if gallery == SOURCE / GALLERY else "Gallery (installed)"
    print(label + ":", gallery)
    return 1 if failed else 3 if conflict else 0


if __name__ == "__main__":
    # Redirected output on Windows may use a legacy encoding.
    sys.stdout.reconfigure(errors="backslashreplace")
    try:
        sys.exit(main())
    except (OSError, RuntimeError, ValueError) as error:
        sys.exit(f"Error: {error}")
