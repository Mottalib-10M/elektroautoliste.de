cd ~/Documents/GitHub/a-publier/Mottalib-10M/elektroautoliste.de
sh -c 'node scripts/check-layout.mjs . && node scripts/check-url-propre.mjs . && node scripts/check-premier-ecran.mjs . && node scripts/check-nombres.mjs . && node scripts/check-contraste.mjs . && node scripts/check-saisie.mjs . && node scripts/check-rendu.mjs .'; echo "navigateur $?"
P=$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')
node_modules/.bin/astro preview --host 127.0.0.1 --port $P >/dev/null 2>&1 & A=$!
sleep 4
node ~/Documents/GitHub/_trame/test-naif/captures.mjs http://127.0.0.1:$P reports/test-naif-2026-12-13/tour10/captures / /de/chinesische-elektroautos/ /de/elektroauto-vorteile/ /de/alle-modelle/ /de/elektroauto-leasing/ --neuf '/de/elektroauto-dienstwagen/|taper=#m-dienstwagen-blp=48000|taper=#m-dienstwagen-kmarbeit=15' --neuf /de/dacia-spring-vs-leapmotor-t03/ --neuf '/de/elektroauto-vorteile/|taper=#m-vorteile-zve=38000' --langue=de-DE --site=elektroautoliste.de; echo "captures $?"
kill $A
