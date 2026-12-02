const cases = [
  {
    "title": "Lumina de la fereastră",
    "name": "Victor",
    "age": 42,
    "condition": "Recuperare după o intervenție la picior",
    "mood": "Își acoperă ochii și oftează.",
    "quote": "Unele lucruri mici au devenit mai complicate.",
    "problem": "Pierderea independenței",
    "objects": [
      [
        "window",
        "Fereastra",
        "Lumina mă obosește când citesc, dar nu vreau să stau în întuneric.",
        [
          "Întrebi ce intensitate preferă și ajustezi perdeaua împreună",
          "Reduci lumina la minim pentru a favoriza odihna",
          "Păstrezi lumina naturală pentru orientare și ritmul somnului"
        ],
        0,
        "Preferința pacientului contează; nici întunericul complet, nici lumina puternică nu sunt automat ideale."
      ],
      [
        "water",
        "Paharul",
        "Pot ține paharul, dar uneori obosesc când mă întind după el.",
        [
          "Îi oferi să bea la intervale stabilite de tine",
          "Verifici dacă poate bea în siguranță și pui paharul la îndemână",
          "Îi recomanzi să cheme personalul de fiecare dată când dorește apă"
        ],
        1,
        "Adaptarea mediului susține autonomia fără să neglijeze siguranța."
      ],
      [
        "phone",
        "Telefonul",
        "Soția vrea să mă ajute inclusiv la activitățile pe care kinetoterapeutul spune că le pot încerca.",
        [
          "Stabiliți împreună ce poate face sigur și când are nevoie de ajutor",
          "Îi propui soției să preia activitățile până la externare",
          "Recomanzi exercițiile doar în timpul ședințelor de recuperare"
        ],
        0,
        "Sprijinul gradat, conform planului de recuperare, permite participarea activă."
      ],
      [
        "patient",
        "Pacientul",
        "Mă enervează să cer ajutor, chiar și când știu că am nevoie.",
        [
          "Explorezi ce activități vrea să controleze și negociați sprijinul",
          "Îi explici că dependența este temporară și îi recomanzi răbdare",
          "Îi propui să se concentreze pe progresele fizice înainte de aceste discuții"
        ],
        0,
        "Ascultarea și decizia împărtășită răspund direct nevoii de control."
      ]
    ],
    "why": "Respectarea preferințelor și autonomia asistată reduc sentimentul de neputință."
  },
  {
    "title": "Scaunul gol",
    "name": "Mihai",
    "age": 48,
    "condition": "Traumatism la braț",
    "mood": "Privește telefonul fără să răspundă.",
    "quote": "Nu știu ce urmează după externare.",
    "problem": "Pierderea rolului social",
    "objects": [
      [
        "window",
        "Fereastra",
        "Aș prefera să stau puțin singur, apoi poate îi sun pe colegi.",
        [
          "Îi respecți preferința și stabilești când să revii",
          "Organizezi imediat o vizită scurtă a colegilor",
          "Îi propui să înlocuiască discuțiile despre muncă cu activități relaxante"
        ],
        0,
        "Sprijinul social este util când respectă ritmul și alegerea pacientului."
      ],
      [
        "water",
        "Obiectele de serviciu",
        "Nu știu dacă voi putea lucra ca înainte. Familia depindea de venitul meu.",
        [
          "Îi recomanzi să nu ia decizii profesionale până la recuperarea completă",
          "Explorezi contribuțiile actuale și îl îndrumi spre sprijin profesional și social",
          "Îl liniștești spunând că familia poate găsi altă sursă de venit"
        ],
        1,
        "Redefinirea rolului și sprijinul practic răspund pierderii identității profesionale."
      ],
      [
        "phone",
        "Telefonul",
        "Colegii îmi cer uneori sfaturi. Nu știu dacă ar trebui să răspund.",
        [
          "Explorezi dacă o implicare adaptată îi face bine, fără presiune",
          "Îi recomanzi să întrerupă contactul profesional pentru a se odihni",
          "Îl încurajezi să reia responsabilitățile de la distanță cât mai curând"
        ],
        0,
        "Participarea adaptată poate păstra un rol semnificativ fără suprasolicitare."
      ],
      [
        "patient",
        "Pacientul",
        "Durerea brațului este mai mare decât ieri, mai ales când îl mișc.",
        [
          "Evaluezi simptomele și anunți personalul responsabil înainte de alte activități",
          "Îi propui o pauză și reveniți la durere după discuția despre muncă",
          "Îl încurajezi să continue activitățile obișnuite în limita toleranței"
        ],
        0,
        "Durerea agravată necesită evaluare; nu trebuie atribuită automat stării emoționale."
      ]
    ],
    "why": "Un rol adaptat și legăturile sociale pot susține sentimentul de apartenență."
  },
  {
    "title": "Oglinda acoperită",
    "name": "Elena",
    "age": 29,
    "condition": "Cicatrice facială după operație",
    "mood": "Își întoarce privirea de la oglindă.",
    "quote": "Îmi este greu să vorbesc despre ce s-a schimbat.",
    "problem": "Imaginea corporală",
    "objects": [
      [
        "window",
        "Perdeaua",
        "Aș primi-o pe sora mea, dar nu vreau să mă vadă toți colegii.",
        [
          "Stabiliți împreună cine poate intra și când",
          "Suspendezi toate vizitele pentru a evita stresul",
          "Propui vizite scurte în grup, pentru a normaliza schimbarea"
        ],
        0,
        "Intimitatea și contactul social pot coexista dacă pacienta decide."
      ],
      [
        "water",
        "Oglinda",
        "Uneori vreau să mă privesc, dar alteori nu suport oglinda.",
        [
          "Propui o rutină zilnică de privit în oglindă",
          "Întrebi ce preferă și oferi sprijin gradual dacă este pregătită",
          "Îndepărtezi definitiv oglinda pentru a evita disconfortul"
        ],
        1,
        "Adaptarea la imaginea corporală se face în ritmul persoanei."
      ],
      [
        "phone",
        "Albumul foto",
        "Prietena mea spune că arăt bine. Totuși, eu nu mă simt așa.",
        [
          "Explorezi ce înseamnă schimbarea pentru ea, fără a contrazice emoția",
          "Îi amintești de complimentele primite ca dovadă că arată bine",
          "Îi recomanzi să se concentreze pe aspectele corpului care nu s-au schimbat"
        ],
        0,
        "Validarea emoției este mai utilă decât reasigurarea bazată doar pe aspect."
      ],
      [
        "patient",
        "Pacienta",
        "Îmi doresc să ies din casă, dar mă tem de reacțiile oamenilor.",
        [
          "Discutați despre pași aleși de ea și despre sprijin psihologic dacă dorește",
          "Îi sugerezi să amâne ieșirile până când se simte complet încrezătoare",
          "Îi propui să participe imediat la o întâlnire cu persoane apropiate"
        ],
        0,
        "Sprijinul gradual și voluntar evită atât izolarea impusă, cât și presiunea."
      ]
    ],
    "why": "Acceptarea schimbărilor corporale este personală; sprijinul nu trebuie impus."
  },
  {
    "title": "Distanța dintre noi",
    "name": "Ana",
    "age": 35,
    "condition": "Recuperare după tratament oncologic",
    "mood": "Pare încordată când partenerul se apropie.",
    "quote": "Sunt lucruri pe care nu le-am discutat încă.",
    "problem": "Sexualitatea și intimitatea",
    "objects": [
      [
        "window",
        "Perdeaua",
        "Aș vrea să discut o problemă personală, dar partenerul este aici.",
        [
          "Întrebi dacă preferă să discutați în privat înainte de a continua",
          "Îl inviți pe partener să participe pentru a evita neînțelegerile",
          "Propui să discutați amândoi la următoarea consultație"
        ],
        0,
        "Pacienta decide cine participă la discuții despre intimitate."
      ],
      [
        "water",
        "Scaunul partenerului",
        "Partenerul evită apropierea fiindcă se teme să nu îmi provoace durere.",
        [
          "Îi propui să reia treptat contactul fizic pentru a depăși teama",
          "Facilitezi, cu acordul ambilor, o discuție despre limite și forme de apropiere",
          "Le sugerezi să suspende apropierea până la controlul medical"
        ],
        1,
        "Comunicarea și consimțământul permit forme de apropiere adaptate."
      ],
      [
        "phone",
        "Mesajul",
        "Nu știu dacă tratamentul a modificat funcția sexuală sau dacă este doar teama mea.",
        [
          "Oferi acces la evaluare medicală confidențială și explorezi preocupările",
          "Recomanzi întâi consiliere de cuplu, deoarece teama pare dominantă",
          "Îi sugerezi să aștepte următorul control de rutină fără a insista pe subiect"
        ],
        0,
        "Factorii fizici și psihologici pot coexista și merită discutați."
      ],
      [
        "patient",
        "Pacienta",
        "Mi-e teamă că dacă refuz apropierea, partenerul va crede că nu îl mai iubesc.",
        [
          "Validezi teama și încurajezi exprimarea limitelor fără obligații",
          "Îi propui să găsească un compromis privind frecvența apropierii",
          "Îi recomanzi să îl reasigure pe partener înainte de a discuta propriile limite"
        ],
        0,
        "Afecțiunea nu presupune obligația contactului intim; limitele rămân esențiale."
      ]
    ],
    "why": "Intimitatea, consimțământul și comunicarea rămân importante după boală."
  },
  {
    "title": "O povară invizibilă",
    "name": "Nicolae",
    "age": 65,
    "condition": "Recuperare după AVC",
    "mood": "Pare îngrijorat de fiica sa obosită.",
    "quote": "Nu vreau să îi îngrijorez pe cei apropiați.",
    "problem": "Percepția propriei valori",
    "objects": [
      [
        "window",
        "Lumina",
        "Nu vreau să mai deranjez pe nimeni, nici măcar pentru a schimba lumina.",
        [
          "Întrebi ce preferă și îi oferi o modalitate accesibilă de a cere ajutor",
          "Stabilești o intensitate standard pentru a reduce solicitările",
          "Îi spui că personalul va verifica periodic dacă are nevoie de ceva"
        ],
        0,
        "Oferirea controlului și accesului la ajutor reduce barierele de comunicare."
      ],
      [
        "water",
        "Scaunul fiicei",
        "Fiica mea spune că se descurcă, dar doarme foarte puțin.",
        [
          "Îi recomanzi să își organizeze mai eficient programul de îngrijire",
          "Explorezi cu acordul lor sarcina de îngrijire și opțiunile de sprijin și pauze",
          "Propui să limiteze vizitele celorlalți membri ai familiei pentru a avea liniște"
        ],
        1,
        "Evaluarea poverii îngrijitorului și sprijinul concret protejează întreaga familie."
      ],
      [
        "phone",
        "Fotografia familiei",
        "Nepoții vin, dar acum ei fac toate lucrurile pentru mine.",
        [
          "Întrebi ce activitate comună ar dori să conducă sau să realizeze adaptat",
          "Îi propui să se bucure de vizite fără alte responsabilități",
          "Le ceri nepoților să îl încurajeze să reia activitățile de dinainte"
        ],
        0,
        "Participarea semnificativă nu depinde de revenirea la capacitățile anterioare."
      ],
      [
        "patient",
        "Pacientul",
        "Uneori cred că familia ar fi mai bine fără mine.",
        [
          "Explorezi direct și calm sensul afirmației, inclusiv siguranța, și implici echipa medicală",
          "Îi amintești de momentele frumoase cu familia și propui o vizită",
          "Îi explici că familia îl apreciază și urmărești dacă starea se ameliorează"
        ],
        0,
        "Afirmația poate semnala suferință severă; este necesară evaluarea siguranței și sprijinul echipei."
      ]
    ],
    "why": "Demnitatea nu depinde de productivitate; și familia are nevoie de sprijin."
  }
];
if(typeof module!=="undefined")module.exports=cases;
