# assets/gfx.js 의 사진을 assets/img/*.webp 로 풀어낸다. small/ 은 휴대폰용 절반 크기:  python tools/images.py   (Pillow 필요)
import base64, io, json, os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); os.makedirs(os.path.join(R, 'img', 'small'), exist_ok=True)
t = open(os.path.join(R, 'gfx.js'), encoding='utf8').read(); total = [0, 0]
for k, v in json.loads(t[t.index('{'):t.rindex('}') + 1]).items():
    im = Image.open(io.BytesIO(base64.b64decode(v.split(',')[1]))).convert('RGB'); q = 88 if k.endswith('_nor') else 82
    for i, (d, s) in enumerate([('img', 1), ('img/small', 2)]):
        if s == 2 and k.startswith('sky'): continue  # 하늘은 휴대폰에서도 원래 크기를 쓴다
        p = os.path.join(R, d, k + '.webp'); (im if s == 1 else im.resize((im.width // s, im.height // s), Image.LANCZOS)).save(p, 'WEBP', quality=q, method=6); total[i] += os.path.getsize(p)
print('img %d KB, small %d KB' % (total[0] // 1024, total[1] // 1024))
