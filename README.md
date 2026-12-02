# Camera empatiei
Joc didactic în română, cinci cazuri, 20 de interacțiuni, scor maxim 1500 XP. Clasamentul se actualizează la 3 secunde. Toți jucătorii au aceleași cazuri. Cazuri fictive; nu este un instrument clinic.

## Publicare
1. Dezarhivează și încarcă toate fișierele (inclusiv public și api) într-un repository GitHub. Importă repository-ul în Vercel, cu presetul Other. Lasă setările din vercel.json.
2. Creează un proiect la https://supabase.com/dashboard. În SQL Editor → New query, copiază integral supabase.sql și apasă Run.
3. În Vercel → Project → Settings → Environment Variables, adaugă SUPABASE_URL (URL-ul proiectului, https://...supabase.co) și SUPABASE_SERVICE_ROLE_KEY (cheia legacy service_role din Supabase, Project Settings → API Keys). Nu folosi cheia anon și nu publica cheia în GitHub. Activează variabilele pentru Production și redeploy.
4. Deschide domeniul Vercel: pagina principală este ecranul prezentatorului. Colegii scanează codul QR sau deschid /?joaca=1&sala=CLASA. Pentru o nouă sesiune folosește un alt cod de sală din pagina principală. Nu este necesar cont de jucător. Numele sunt vizibile în clasament; recomandăm pseudonime.
5. Testează cu două telefoane înainte de oră. Clasamentul este public pentru cei care cunosc codul sălii; nu include date medicale reale.

## Probă fără internet / bază de date
Deschide public/index.html?joaca=1&demo=1 în browser (sau folosește un server local: python -m http.server 8000 --directory public, apoi http://localhost:8000/?joaca=1&demo=1). Proba nu transmite scoruri. QR și leaderboard funcționează numai după configurarea backendului.

## Reguli
Fiecare caz are patru obiecte interactive și un verdict final. +50 XP per intervenție adecvată, +100 XP per verdict corect. Departajare: numărul cazurilor finalizate, apoi momentul ultimei actualizări. Scorul este calculat și în backend; conținutul educațional este public, deci nu este un examen securizat. Nu există autentificare a prezentatorului; codurile de sală separă sesiunile. La reîncărcarea paginii jucătorul începe o sesiune nouă.
