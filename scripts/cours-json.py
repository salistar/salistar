"""Construit app/lib/cours.json depuis le dossier des cours (infos.json + mesures des vidéos)."""
import json,sys
from pathlib import Path
B=Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/"salistar-cours";O=[]
for c in ["istqb","qa","playwright","selenium","robot","cypress"]:
    i=json.loads((B/c/"infos.json").read_text(encoding="utf-8"));M=[]
    for m in i["modules"]:
        f=next((B/c/"modules").glob(f"{m['n']:02}-*.md")).stem;v=B/"videos"/c/f"{f}.json";v=json.loads(v.read_text(encoding="utf-8")) if v.exists() and (B/"media"/"cours"/c/f"{f}.mp4").exists() else {"duree":0,"chapitres":[]}
        w=B/"videos3"/c/f"{f}.json";w=json.loads(w.read_text(encoding="utf-8")) if w.exists() and (B/"media"/"cours"/c/"v3"/f"{f}.mp4").exists() else {"duree":0,"chapitres":[]}
        y=B/"videos4"/c/f"{f}.json";y=json.loads(y.read_text(encoding="utf-8")) if y.exists() and (B/"media"/"cours"/c/"v4"/f"{f}.mp4").exists() else {"duree":0,"chapitres":[]}
        M.append(dict(n=m["n"],slug=f,titre=m["titre"],objectif=m["objectif"],duree=round(v["duree"]),chapitres=v["chapitres"],duree2=round(w["duree"]),chapitres2=w["chapitres"],duree3=round(y["duree"]),chapitres3=y["chapitres"]))
    p=B/"media"/"cours"/c/"pages.txt"
    O.append(dict(cle=c,titre=i["titre"],sousTitre=i["sousTitre"],niveau=i["niveau"],prerequis=i["prerequis"],acquis=i["acquis"],duree=sum(m["duree"] for m in M),tp=len(list((B/c/"tp").glob("tp-*.md"))),pages=int(p.read_text()) if p.exists() else 0,modules=M))
Path(__file__).resolve().parent.parent.joinpath("app/lib/cours.json").write_text(json.dumps(O,ensure_ascii=False,indent=1)+"\n",encoding="utf-8")
print([(o["cle"],o["duree"],o["tp"],o["pages"]) for o in O])
