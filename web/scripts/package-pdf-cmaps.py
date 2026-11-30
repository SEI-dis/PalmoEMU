"""Build the local PDF manual CMaps from the pinned upstream npm tarball."""
# SPDX-License-Identifier: AGPL-3.0-or-later
import argparse
import base64
import hashlib
import io
import json
from pathlib import Path
import tarfile
import zipfile

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('package', type=Path, help='pdfjs-dist npm tarball')
args = parser.parse_args()
dist = json.loads((root / 'sources/pdfjs-build.json').read_text(encoding='utf-8'))['distribution']
raw = args.package.read_bytes()
if hashlib.sha512(raw).digest() != base64.b64decode(dist['integrity'].removeprefix('sha512-')):
    raise ValueError('Wrong pdfjs-dist package')

with tarfile.open(fileobj=io.BytesIO(raw), mode='r:gz') as source:
    members = sorted((m for m in source if m.isfile() and Path(m.name).parent.as_posix() == 'package/cmaps'), key=lambda m: m.name)
    with zipfile.ZipFile(root / 'vendor/pdfjs/cmaps.zip', 'w') as archive:
        for member in members:
            name = Path(member.name).name
            if name != 'LICENSE' and not name.endswith('.bcmap'):
                raise ValueError('Unexpected upstream CMap file: ' + name)
            data = source.extractfile(member).read()
            info = zipfile.ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
            if name == 'LICENSE':
                (root / 'licenses/PDFjs-CMaps-Adobe.txt').write_bytes(data)
