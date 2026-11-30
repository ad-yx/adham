#!/usr/bin/env python3
"""Inline data_*.js into template.html -> index.html (single self-contained page)."""
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
data = "".join("<script>\n" + open(f, encoding="utf-8").read() + "\n</script>\n"
               for f in sorted(glob.glob(os.path.join(here, "data_*.js"))))
tpl = open(os.path.join(here, "template.html"), encoding="utf-8").read()
open(os.path.join(here, "index.html"), "w", encoding="utf-8").write(tpl.replace("/*__DATA__*/", data))
print("built index.html")
