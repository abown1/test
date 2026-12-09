import json,re,os
src=open('/home/user/test/index.html',encoding='utf-8-sig').read().split('\n')
d=json.load(open('dump.json'));err=json.load(open('dump_err.json'))
out='/home/user/test/unity/XianWu/Assets/StreamingAssets/webdata'
os.makedirs(out,exist_ok=True)
decl={}
pat=re.compile(r'^(const|var|let) ([A-Za-z_$][A-Za-z0-9_$]*)\s*=')
for i,l in enumerate(src):
    m=pat.match(l)
    if m and m.group(2) not in decl:
        c=''
        for k in (i-1,i-2):
            s=src[k].strip()
            if s.startswith('//'):c=s.lstrip('/ ').strip();break
        decl[m.group(2)]=(i+1,c[:110])
rows=[]
for k in sorted(d):
    s=json.dumps(d[k],ensure_ascii=False,separators=(',',':'))
    with open(f'{out}/{k}.json','w',encoding='utf-8') as f:f.write(s)
    ln,c=decl.get(k,(0,''))
    rows.append((k,ln,len(s.encode()),c))
idx={'source':'index.html v0.7.9 (branch claude/project-thread-wpv7a2, commit 48fca9a)','dumped':'runtime, after new game start (all patches applied)','tables':[{'name':k,'line':ln,'bytes':n,'note':c} for k,ln,n,c in rows],'notDumped':sorted(err)}
json.dump(idx,open(f'{out}/_index.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
with open('/home/user/work/tables.md','w',encoding='utf-8') as f:
    for k,ln,n,c in rows:f.write(f'| `{k}` | {ln} | {n} | {c.replace("|","/")} |\n')
print(len(rows),sum(r[2] for r in rows))
