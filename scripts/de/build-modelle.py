#!/usr/bin/env python3
"""Baut src/data/modelle.json (rejouable) : Herstellerdaten (specs/<id>.json, gelesen von den deutschen Preislisten und
Websites der Hersteller), Fotos (photos/meta-*.json, Wikimedia Commons, Lizenz gelesen) und Neuzulassungen 2026
(KBA FZ10, Datenlizenz Deutschland – Namensnennung 2.0). Ein Modell ohne Preis, WLTP oder Foto wird nicht aufgenommen.
Usage : python3 scripts/de/build-modelle.py <dossier-travail>"""
import json, sys, os, glob, shutil, re, subprocess
TEST = '--test' in sys.argv  # Probebau ohne Fotos : nie veröffentlichen
sys.argv = [a for a in sys.argv if a != '--test']
W = sys.argv[1] if len(sys.argv) > 1 else '/Users/mottalib/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/construction/de-eauto-travail'
SITE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KBA = json.load(open(os.path.join(W, 'kba-2026.json')))
SEG = {'klein': ['dacia-spring', 'leapmotor-t03', 'hyundai-inster', 'citroen-e-c3', 'fiat-500e', 'renault-5', 'renault-twingo', 'fiat-grande-panda', 'byd-dolphin-surf', 'opel-corsa', 'mini-cooper-e'],
       'kompakt': ['vw-id3', 'cupra-born', 'mg4-urban'], 'limousine': ['tesla-model-3', 'vw-id7', 'kia-ev4', 'mercedes-cla', 'audi-a6']}
seg = lambda i: next((k for k, v in SEG.items() if i in v), 'suv')
fotos = {}
for f in glob.glob(os.path.join(W, 'photos', 'meta-*.json')):
    fotos.update({k: v for k, v in json.load(open(f)).items() if k != 'manquants'})
# Anzeigename : Schreibweise des Herstellers gekürzt (Menü-Auswahl, check-rendu « choix coupé »).
NAMEN = {'mercedes-cla': 'CLA', 'mercedes-glc': 'GLC', 'audi-q6': 'Q6 e-tron', 'audi-a6': 'A6 e-tron', 'mini-cooper-e': 'Cooper E', 'renault-5': '5 E-Tech', 'renault-twingo': 'Twingo E-Tech', 'hyundai-inster': 'Inster'}
out, fehlt = [], []
for f in sorted(glob.glob(os.path.join(W, 'specs', '*.json'))):
    s = json.load(open(f)); i = s['id']; e = s['einstieg']; x = s.get('reichweite_max') or {}
    fo = fotos.get(i); k = KBA['modelle'].get(i)
    if not os.path.exists(os.path.join(SITE, 'src', 'content', 'modelle', f'{i}.ts')) and not TEST:
        fehlt.append((i, 'keine Modellseite (Grenze 100 Seiten)')); continue
    if TEST and not fo: fo = {'fichier': f'/images/modelle/{i}.webp', 'largeur': 1000, 'hauteur': 667, 'alt': {'de': 'TEST', 'en': 'TEST'}, 'auteur': 'TEST', 'licence': 'TEST', 'licenceUrl': 'https://example.org', 'source': 'https://example.org', 'annee': ''}
    if not (e.get('preis') and e.get('wltp_km') and fo and k):
        fehlt.append((i, 'preis' if not e.get('preis') else 'wltp' if not e.get('wltp_km') else 'foto' if not fo else 'kba')); continue
    src = os.path.join(W, 'photos', f'{i}.webp'); dst = os.path.join(SITE, 'public', 'images', 'modelle', f'{i}.webp')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.exists(src):
        shutil.copyfile(src, dst)
        # Vorschaubild 480 px für die Karten (Startseite, Listen) : ein Viertel des Gewichts, darf ohne lazy laden.
        klein = os.path.join(os.path.dirname(dst), 'klein', f'{i}.webp'); os.makedirs(os.path.dirname(klein), exist_ok=True)
        subprocess.run(['cwebp', '-quiet', '-q', '75', '-resize', '480', '0', src, '-o', klein], check=True)
    out.append({'id': i, 'marke': s['marke'], 'name': NAMEN.get(i, s['name']), 'segment': seg(i), 'kba': k, 'rang': 0,
        'version': e['version'], 'preis': e['preis'], 'wltp': e['wltp_km'], 'akku': e.get('batterie_kwh'), 'akku_art': e.get('batterie_art'),
        'verbrauch': e.get('verbrauch_kwh_100'), 'dc_kw': e.get('dc_kw') if isinstance(e.get('dc_kw'), (int, float)) else None,
        # DC nur als Option (Text in den specs, « optional 50 kW ») : Leistung der Option, Serie ohne DC.
        'dc_option_kw': (int(re.search(r'(\d+)\s*kW', e['dc_kw']).group(1)) if isinstance(e.get('dc_kw'), str) and re.search(r'(\d+)\s*kW', e['dc_kw']) else None), 'dc_min': e.get('dc_10_80_min'), 'ac_kw': e.get('ac_kw'), 'kw': e.get('leistung_kw'),
        'antrieb': e.get('antrieb'), 'laenge': e.get('laenge_mm'), 'kofferraum': e.get('kofferraum_l'), 'sitze': e.get('sitze'),
        'max_version': x.get('version'), 'max_preis': x.get('preis'), 'max_wltp': x.get('wltp_km'),
        'quellen': [{'feld': q['feld'], 'url': q['url'], 'titel': q['titel'], 'stand': q.get('stand'), 'gelesen': q['gelesen'], 'typ': q.get('quelle_typ', '')} for q in s['quellen'] if not q['feld'].startswith('(') and q.get('url','').startswith('http')],
        'foto': {'datei': fo['fichier'], 'breite': fo['largeur'], 'hoehe': fo['hauteur'], 'alt': fo['alt'], 'autor': fo['auteur'], 'lizenz': fo['licence'], 'lizenzUrl': fo['licenceUrl'], 'quelle': fo['source'].replace('(', '%28').replace(')', '%29'), 'jahr': str(fo.get('annee', ''))},
        'hinweise': s.get('hinweise', [])})
out.sort(key=lambda m: -m['kba'])
for n, m in enumerate(out, 1): m['rang'] = n
json.dump({'quelle': KBA['quelle'], 'bis_monat': KBA['bis_monat'], 'bis_text': KBA['bis_text'], 'veroeffentlicht': KBA['veroeffentlicht'], 'preise_gelesen': '2026-12-12', 'modelle': out},
          open(os.path.join(SITE, 'src', 'data', 'modelle.json'), 'w'), ensure_ascii=False, indent=1)
print(f'{len(out)} Modelle geschrieben ; nicht aufgenommen : {fehlt}')
