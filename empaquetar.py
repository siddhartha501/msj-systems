from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from shutil import copyfile

root = Path('dist')
index = root / 'index.html'
if not index.is_file():
    raise SystemExit('Falta dist/index.html. Ejecuta npm run build.')
package = Path('MSJ-Systems.zip')
with ZipFile(package, 'w', ZIP_DEFLATED) as archive:
    archive.write(index, 'index.html')
    for file in sorted(root.rglob('*')):
        if file.is_file() and file != index:
            archive.write(file, file.relative_to(root).as_posix())
with ZipFile(package) as archive:
    assert archive.testzip() is None
    assert archive.read('index.html') == index.read_bytes()
copyfile(package, 'msj-web.zip')
