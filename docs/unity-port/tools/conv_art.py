# 把網頁版 assets/ 轉成 Unity 可匯入的 PNG（Unity 不支援 webp），保留資料夾結構
import os,sys
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
n=0
for root,_,files in os.walk(src):
    for f in files:
        p=os.path.join(root,f);rel=os.path.relpath(p,src);base,ext=os.path.splitext(rel);ext=ext.lower()
        o=os.path.join(dst,base+('.png' if ext in('.webp','.png') else ext))
        os.makedirs(os.path.dirname(o),exist_ok=True)
        if ext=='.webp':Image.open(p).save(o,optimize=True)
        else:
            import shutil;shutil.copyfile(p,o)
        n+=1
print(n)
