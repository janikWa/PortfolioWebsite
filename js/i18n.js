(function () {
  "use strict";

  var LANG_KEY = "site-lang";

  var dict = {
    common: {
      skip_link: { de: "Zum Inhalt springen", en: "Skip to content" },
      nav_home: { de: "Start", en: "Home" },
      nav_services: { de: "Leistungen", en: "Services" },
      nav_process: { de: "Ablauf", en: "Process" },
      nav_work: { de: "Referenzen", en: "Work" },
      nav_about: { de: "Über mich", en: "About" },
      nav_contact_btn: { de: "Kontakt", en: "Contact" },
      nav_toggle_aria: { de: "Menü öffnen", en: "Open menu" },
      footer_nav_aria: { de: "Footer-Navigation", en: "Footer navigation" },
      social_aria: { de: "Soziale Netzwerke", en: "Social links" },
      footer_name: { de: "janik wahrheit · Websites & Tools", en: "janik wahrheit · Websites & tools" },
      made_by: { de: "Made by", en: "Made by" },
      tagline: { de: "Websites & Automationen", en: "Websites & automation" },
      theme_toggle_aria: { de: "Dunkles Design", en: "Dark mode" },
      back_to_top: { de: "Nach oben", en: "Back to top" },
      nav_imprint: { de: "Impressum", en: "Legal notice" },
      nav_privacy: { de: "Datenschutz", en: "Privacy" },
      legal_aria: { de: "Rechtliches", en: "Legal" },
      legal_de_only: { de: "", en: "This page is provided in German, the legally binding version." }
    },

    home: {
      title: {
        de: "Janik Wahrheit — Websites & IT-Lösungen ",
        en: "Janik Wahrheit — Websites & IT Solutions"
      },
      meta_desc: {
        de: "Ich baue Websites und individuelle IT-Lösungen für kleine Unternehmen und Selbstständige – persönlich, verständlich und direkt mit mir.",
        en: "I build websites and custom IT solutions for small businesses and freelancers — personal, clear, and directly with me."
      },
      hero_aria: { de: "Einleitung", en: "Introduction" },
      hero_h1: {
        de: "<span class=\"l l1\">Individuelle</span> <span class=\"l l2\"><span class=\"rotator\" data-words=\"Websites|Automationen|Dashboards|Web-Apps\">Websites</span></span> <span class=\"l l3\">für dein</span> <span class=\"l l4\">Unternehmen\u00a0—</span> <span class=\"l l5 accent-text\">persönlich entwickelt.</span>",
        en: "<span class=\"l l1\">Custom</span> <span class=\"l l2\"><span class=\"rotator\" data-words=\"websites|automations|dashboards|web apps\">websites</span></span> <span class=\"l l3\">for your</span> <span class=\"l l4\">business\u00a0—</span> <span class=\"l l5 accent-text\">built by me, personally.</span>"
      },
      hero_sub: {
        de: "Ich baue dir eine moderne Website – und schaue gemeinsam mit dir, wo individuelle IT-Lösungen deinen Arbeitsalltag spürbar leichter machen. Persönlich, ehrlich und ohne Fachchinesisch.",
        en: "I'll build you a modern website — and together we'll look at where custom IT solutions can make your day-to-day noticeably easier. Personal, honest and jargon-free."
      },
      hero_cta_primary: {
        de: "Schreib mir",
        en: "Get in touch"
      },
      hero_cta_secondary: { de: "So arbeite ich", en: "How I work" },

      demo_title: { de: "Beispiel-Ablauf", en: "Example flow" },
      demo_live: { de: "läuft", en: "running" },
      demo1: { de: "Anfrage über deine Website", en: "Enquiry via your website" },
      demo2: { de: "Automatisch erfasst", en: "Captured automatically" },
      demo3: { de: "Termin online gebucht", en: "Appointment booked online" },
      demo4: { de: "Im Dashboard sichtbar", en: "Visible in your dashboard" },
      tick_auto: { de: "Automationen", en: "Automation" },


      services_eyebrow: { de: "Was ich anbiete", en: "What I offer" },
      services_h2: {
        de: "Wie ich dir Arbeit abnehme",
        en: "How I take work off your plate"
      },
      services_sub: {
        de: "Pragmatisch statt überladen: Ich baue genau das, was du im Alltag wirklich brauchst – nicht mehr und nicht weniger.",
        en: "Pragmatic, not bloated: I build exactly what you actually need day to day — no more, no less."
      },

      service1_title: { de: "Websites", en: "Websites" },
      service1_desc: {
        de: "Schnelle, saubere Websites, die auf dem Handy genauso gut funktionieren wie am Laptop und klar zeigen, was du anbietest – von der einfachen Landingpage bis zur kompletten Seite für deinen Betrieb.",
        en: "Fast, clean websites that work as well on a phone as on a laptop and make clear what you offer — from a simple landing page to a full site for your business."
      },
      service0_title: { de: "Automationen", en: "Automation" },
      service0_desc: {
        de: "Wiederkehrende Aufgaben laufen von allein: Anfragen werden automatisch erfasst, Daten zwischen deinen Programmen übertragen, Termine gebucht und Berichte erstellt – ohne dass jemand Daten doppelt pflegt oder per Hand kopiert.",
        en: "Recurring tasks run on their own: enquiries are captured automatically, data moves between your programs, appointments get booked and reports get created – without anyone entering data twice or copying it by hand."
      },
      service2_title: { de: "Tools & Dashboards", en: "Tools & dashboards" },
      service2_desc: {
        de: "Software, die genau zu deinem Betrieb passt: interne Tools, die deine Abläufe abbilden, und Dashboards, die Daten aus verschiedenen Quellen zusammenführen und dir auf einen Blick zeigen, wo du stehst – statt Excel-Listen, bei denen irgendwann keiner mehr durchblickt.",
        en: "Software built around your business: internal tools that map how you work, and dashboards that bring data from different sources together and show you at a glance where you stand – instead of spreadsheets nobody can make sense of anymore."
      },
      service3_title: { de: "Ehrliche Einschätzung", en: "Honest advice" },
      service3_desc: {
        de: "Du bist unsicher, welches Tool oder welche Lösung zu dir passt? Ich schaue es mir mit dir an und sage dir ehrlich, was sich lohnt – und was nicht.",
        en: "Not sure which tool or solution fits you? I'll look at it with you and tell you honestly what's worth it — and what isn't."
      },
      chat_q: { de: "Brauche ich wirklich eine eigene App?", en: "Do I really need my own app?" },
      chat_a: {
        de: "Ehrlich? Wahrscheinlich nicht. Eine gute Web-App reicht völlig.",
        en: "Honestly? Probably not. A good web app will do the job."
      },

      flow_eyebrow: { de: "Mehr als eine Website", en: "More than a website" },
      flow_h2: { de: "Von der Website zur passenden IT‑Lösung", en: "From website to the right IT solution" },
      flow_sub: {
        de: "Die meisten Projekte starten mit einer Website. Wenn wir uns unterhalten, sehen wir oft, wo im Alltag unnötig Zeit verloren geht – und genau da setze ich mit individuellen IT-Lösungen an.",
        en: "Most projects start with a website. When we talk, we often spot where time is being lost day to day — and that's exactly where I step in with custom IT solutions."
      },
      flow1_label: { de: "Der Start", en: "The start" },
      flow1_title: {
        de: "Deine Website",
        en: "Your website"
      },
      flow1_desc: {
        de: "Ein moderner, schneller Auftritt, der dein Angebot klar zeigt und dir Anfragen bringt.",
        en: "A modern, fast online presence that shows what you offer and brings you enquiries."
      },
      flow2_label: { de: "Im Gespräch", en: "In conversation" },
      flow2_title: { de: "Potenzial erkennen", en: "Spot the potential" },
      flow2_desc: {
        de: "Wir schauen uns gemeinsam deine Abläufe an: Wo pflegst du Daten doppelt, überträgst sie per Hand oder suchst ewig?",
        en: "We look at your workflows together: where are you entering data twice, copying it by hand or searching forever?"
      },
      flow3_label: { de: "Der nächste Schritt", en: "The next step" },
      flow3_title: { de: "Individuelle IT-Lösung", en: "Custom IT solution" },
      flow3_desc: {
        de: "Tools, Dashboards und Automatisierungen, die genau zu deinem Betrieb passen.",
        en: "Tools, dashboards and automation that fit exactly how your business works."
      },
      flow3_chip1: { de: "Anfragen automatisch erfassen", en: "Capture enquiries automatically" },
      flow3_chip2: { de: "Excel → Dashboard", en: "Spreadsheet → dashboard" },
      flow3_chip3: { de: "Online-Terminbuchung", en: "Online booking" },
      flow3_chip4: { de: "Angebote & Rechnungen per Klick", en: "Quotes & invoices in one click" },
      flow3_chip5: { de: "Kundendaten an einem Ort", en: "All customer data in one place" },
      flow3_chip6: { de: "Digitale Formulare statt Papier", en: "Digital forms instead of paper" },
      flow3_chip7: { de: "Automatische Erinnerungen", en: "Automatic reminders" },
      flow3_chip8: { de: "Lagerbestand im Blick", en: "Stock levels at a glance" },
      flow_note: {
        de: "Kein Muss: Wenn eine Website alles ist, was du brauchst, bleibt es genau dabei.",
        en: "No pressure: if a website is all you need, that's exactly what you get."
      },

      process_eyebrow: { de: "So läuft's ab", en: "How it works" },
      process_h2: { de: "Vom ersten Kontakt bis zum Go‑live", en: "From first contact to go‑live" },
      process_sub: {
        de: "Vier klare Schritte – du weißt jederzeit, wo dein Projekt steht.",
        en: "Four clear steps — you always know where your project stands."
      },
      step1_title: { de: "Erstkontakt", en: "First contact" },
      step1_desc: {
        de: "Du erzählst mir kurz, worum es geht. In einem unverbindlichen Gespräch klären wir deine Ziele, Wünsche und den Rahmen.",
        en: "You tell me briefly what it's about. In a no-obligation chat we figure out your goals, wishes and scope."
      },
      step2_title: { de: "Konzept", en: "Concept" },
      step2_desc: {
        de: "Du bekommst von mir einen klaren Plan mit Aufbau, Funktionen, Zeitrahmen und Kosten – bevor es losgeht.",
        en: "I send you a clear plan covering structure, features, timeline and cost — before anything starts."
      },
      step3_title: { de: "Entwicklung", en: "Development" },
      step3_desc: {
        de: "Ich setze Design und Technik um. Du siehst regelmäßig Zwischenstände und gibst mir Feedback.",
        en: "I build the design and the tech. You see regular progress and give me feedback along the way."
      },
      step4_title: { de: "Launch & Go", en: "Launch & go" },
      step4_desc: {
        de: "Test, Feinschliff, live. Danach bin ich weiter für Anpassungen und neue Ideen für dich da.",
        en: "Testing, polish, live. After that I'm still around for changes and new ideas."
      },

      work_eyebrow: { de: "Referenzen", en: "Selected work" },
      work_h2: { de: "Kundenprojekte", en: "Client projects" },
      work_sub: { de: "Websites, die ich für Kunden gebaut habe – weitere folgen.", en: "Websites I’ve built for clients — more to come." },

      work_open: { de: "Im neuen Tab öffnen", en: "Open in new tab" },
      work_explore: { de: "Website erkunden", en: "Explore the website" },
      work_placeholder_cat: { de: "Kundenprojekt", en: "Client project" },
      work_placeholder_tab: { de: "Dein Projekt", en: "Your project" },
      work_placeholder_title: { de: "Dein Projekt", en: "Your project" },
      work_placeholder_desc: {
        de: "Website, Automation oder individuelles Tool – dieser Platz ist für das nächste Projekt reserviert. Vielleicht ja deins.",
        en: "Website, automation or custom tool — this spot is reserved for the next project. Maybe it’s yours."
      },
      work_cta_kicker: { de: "Platz für dein Projekt", en: "Room for your project" },
      work_cta_title: { de: "Hier könnte <em>deine</em> Website stehen.", en: "<em>Your</em> website could be right here." },
      work_cta_text: {
        de: "Erzähl mir kurz, was du vorhast. Ich melde mich innerhalb von 48 Stunden persönlich bei dir – mit einer ersten, ehrlichen Einschätzung.",
        en: "Tell me briefly what you have in mind. I'll get back to you personally within 48 hours with an honest first take."
      },
      work_cta_primary: { de: "Projekt anfragen", en: "Start a project" },
      work_cta_secondary: { de: "So arbeite ich", en: "How I work" },
      ref_cat: { de: "Kundenprojekt · Website", en: "Client project · Website" },
      ref1_desc: {
        de: "Website für einen Heizungsfachbetrieb aus Jockgrim: Leistungen, Wartungsverträge, Spartipps und ein Kontaktformular.",
        en: "Website for a heating specialist based in Jockgrim, Germany: services, maintenance contracts, energy-saving tips and a contact form."
      },
      ref2_desc: {
        de: "Website für einen Landmaschinen- und Gartengerätehändler aus Rheinzabern: Sortiment und Marken, Werkstatt mit TÜV-Terminanfrage, Öffnungsstatus und Anfrageformular.",
        en: "Website for an agricultural machinery and garden equipment dealer in Rheinzabern, Germany: product range and brands, workshop with MOT appointment requests, live opening status and an enquiry form."
      },
      ref3_desc: {
        de: "Website für einen Lauf- und Triathlon-Coach aus Herxheim: Laktat-Feldstufentest mit interaktiver Laktatkurve, Pulszonen, Preise, Coaching und Anfrageformular.",
        en: "Website for a running and triathlon coach in Herxheim, Germany: lactate field test with an interactive lactate curve, heart rate zones, prices, coaching and an enquiry form."
      },
      teaser_p1: {
        de: "<strong>Hi, ich bin Janik</strong> – ich studiere Wirtschaftsingenieurwesen (M.Sc.) am KIT und komme aus der Data Science. Ich baue Websites, Automationen und individuelle Tools für Selbstständige und kleine Betriebe.",
        en: "<strong>Hi, I’m Janik</strong> — I’m studying Industrial Engineering (M.Sc.) at KIT and come from a data science background. I build websites, automation and custom tools for freelancers and small businesses."
      },
      teaser_p2: {
        de: "Kein Agentur-Apparat, keine Buzzwords: Du sprichst direkt mit mir, und ich sage dir ehrlich, was für dich sinnvoll ist.",
        en: "No agency machine, no buzzwords: you talk directly to me, and I'll tell you honestly what makes sense for you."
      },
      teaser_link: { de: "Mehr über mich →", en: "More about me →" },
      teaser_link_label: { de: "Mehr über mich", en: "More about me" },
      teaser_img_alt: { de: "Memoji von Janik", en: "Memoji of Janik" },

      contact_status: {
        de: "Ich habe Zeit für neue Projekte",
        en: "I have time for new projects"
      },
      contact_h2: {
        de: "Lass uns über dein Projekt sprechen",
        en: "Let's talk about your project"
      },
      contact_sub: {
        de: "Ob Website oder individuelles Tool: Erzähl mir kurz, was du vorhast. Ich melde mich innerhalb von 48 Stunden persönlich bei dir – mit einer ersten, ehrlichen Einschätzung.",
        en: "Website or custom tool: tell me briefly what you have in mind. I'll get back to you personally within 48 hours with an honest first take."
      },
      contact_email_btn: {
        de: "Schreib mir",
        en: "Write to me"
      },
      contact_linkedin_btn: { de: "LinkedIn", en: "LinkedIn" },
      contact_meta: { de: "Gern auch remote – egal, wo du sitzt.", en: "Remote works too — wherever you are." },
      contact_alt: { de: "Lieber direkt?", en: "Rather go direct?" },

      chat_status: { de: "Antwortet innerhalb von 48 Stunden", en: "Replies within 48 hours" },
      chat_log_aria: { de: "Chatverlauf", en: "Chat history" },
      chat_next: { de: "Weiter", en: "Next" },
      chat_q_name: { de: "Hi! Schön, dass du da bist. Wie heißt du?", en: "Hi! Great to have you here. What's your name?" },
      chat_q_topic: { de: "Freut mich, {name}! Worum geht's?", en: "Nice to meet you, {name}! What's it about?" },
      chat_q_message: {
        de: "Erzähl mir kurz von deinem Projekt: Was hast du vor, und gibt es schon einen Zeitrahmen?",
        en: "Tell me a bit about your project: what do you have in mind, and is there a timeframe yet?"
      },
      chat_q_contact: { de: "Klingt spannend! Wie erreiche ich dich?", en: "Sounds exciting! How can I reach you?" },
      chat_q_send: { de: "Alles beisammen. Soll ich die Nachricht abschicken?", en: "Got everything. Shall I send your message?" },
      chat_l_name: { de: "Dein Name", en: "Your name" },
      chat_l_topic: { de: "Worum geht es?", en: "What's it about?" },
      chat_l_message: { de: "Deine Nachricht", en: "Your message" },
      chat_l_email: { de: "E-Mail-Adresse", en: "Email address" },
      chat_l_phone: { de: "Telefon (optional)", en: "Phone (optional)" },
      chat_t1: { de: "Website", en: "Website" },
      chat_t2: { de: "Automation", en: "Automation" },
      chat_t3: { de: "Individuelles Tool", en: "Custom tool" },
      chat_t4: { de: "Etwas anderes", en: "Something else" },
      chat_hint_message: { de: "Strg/⌘ + Enter zum Weiter", en: "Ctrl/⌘ + Enter to continue" },
      chat_privacy: {
        de: "Mit dem Absenden werden deine Angaben zur Bearbeitung deiner Anfrage übermittelt. Mehr dazu in der <a href=\"datenschutz/\">Datenschutzerklärung</a>.",
        en: "When you send this, your details are transmitted so I can handle your request. More in the <a href=\"datenschutz/\">privacy policy</a> (German)."
      },
      chat_send: { de: "Nachricht senden", en: "Send message" },
      chat_sending: { de: "Wird gesendet …", en: "Sending …" },
      chat_restart: { de: "Neue Nachricht schreiben", en: "Write a new message" },
      chat_edit: { de: "Antwort ändern", en: "Change answer" },
      chat_ok: {
        de: "Danke, {name}! Deine Nachricht ist angekommen. Ich melde mich so schnell wie möglich bei dir.",
        en: "Thanks, {name}! Your message has arrived. I'll get back to you as soon as possible."
      },
      chat_err_generic: {
        de: "Da ist bei mir etwas schiefgelaufen. Schreib mir bitte direkt an hallo@janikwahrheit.de.",
        en: "Something went wrong on my end. Please email me directly at hallo@janikwahrheit.de."
      },
      chat_err_links: {
        de: "Deine Nachricht enthält zu viele Links (maximal 2). Tipp oben auf deine Nachricht, um sie zu ändern.",
        en: "Your message contains too many links (2 at most). Tap your message above to change it."
      },
      chat_err_input: {
        de: "Bitte prüf deine Angaben, da passt etwas noch nicht. Tipp auf eine Antwort, um sie zu ändern.",
        en: "Please check your details, something isn't right yet. Tap an answer to change it."
      },
      chat_err_rate: { de: "Zu viele Anfragen. Bitte versuch es später noch einmal.", en: "Too many requests. Please try again later." },
      chat_err_network: { de: "Senden fehlgeschlagen. Bitte versuch es später noch einmal.", en: "Sending failed. Please try again later." }
    },

    about: {
      title: { de: "Über mich — Janik Wahrheit", en: "About — Janik Wahrheit" },
      meta_desc: {
        de: "Janik Wahrheit — Masterstudent Wirtschaftsingenieurwesen am KIT. Ich baue maßgeschneiderte digitale Werkzeuge und Web-Projekte. Lebenslauf und Portfolio.",
        en: "Janik Wahrheit — Master's student in Industrial Engineering at KIT building custom digital tools and web projects. CV and portfolio."
      },
      page_h1: { de: "Über mich", en: "About Me" },
      page_sub: {
        de: "Masterstudent am KIT – und derjenige, der dein Projekt von der Idee bis zum fertigen Code umsetzt.",
        en: "Master's student at KIT — and the person who takes your project from idea to finished code."
      },
      photo_alt: { de: "Foto von Janik Wahrheit", en: "Photo of Janik Wahrheit" },
      cv_page_title: { de: "Lebenslauf — Janik Wahrheit", en: "CV — Janik Wahrheit" },
      profile_label: { de: "Profil", en: "Profile" },
      cv_meta_desc: {
        de: "Janik Wahrheit — Masterstudent Wirtschaftsingenieurwesen am KIT. Lebenslauf, Projekte und Kenntnisse.",
        en: "Janik Wahrheit — Master's student in Industrial Engineering at KIT. CV, projects and skills."
      },
      cv_sub_line: {
        de: "Masterstudent Wirtschaftsingenieurwesen am KIT · Data Science · Mitgründer von usegradias.ai.",
        en: "Master's student in Industrial Engineering at KIT · Data Science · Co-founder of usegradias.ai."
      },
      cv_p2: {
        de: 'Mein technisches Fundament habe ich in der Data-Science-Abteilung bei Porsche gesammelt – erst als Praktikant, dann als Werkstudent im Bereich Data.Driven.Quality. Seit Dezember 2025 baue ich als Mitgründer <a href="https://usegradias.ai/" target="_blank" rel="noopener">usegradias.ai</a> auf.',
        en: 'I built my technical foundation in the Data Science department at Porsche – first as an intern, then as a working student in Data.Driven.Quality. Since December 2025 I have been building <a href="https://usegradias.ai/" target="_blank" rel="noopener">usegradias.ai</a> as a co-founder.'
      },
      cv_p3: {
        de: "Meine Bachelorarbeit über heavy-tailed Regularisierung in neuronalen Netzen habe ich mit 1,0 abgeschlossen. Durch mein ingenieurwissenschaftliches Studium gehe ich Probleme analytisch an – und setze Lösungen am liebsten direkt in Code um.",
        en: "I completed my bachelor's thesis on heavy-tailed regularization in neural networks with a grade of 1.0. My engineering studies taught me to approach problems analytically – and I prefer to turn solutions straight into code."
      },

      p_wave: { de: "Hi 👋", en: "Hi 👋" },
      p1: {
        de: "Ich bin Janik, Masterstudent des Wirtschaftsingenieurwesens am KIT (Karlsruher Institut für Technologie).",
        en: "I'm Janik, a Master's student in Industrial Engineering at KIT (Karlsruhe Institute of Technology)."
      },
      p2: {
        de: 'Neben meinem Studium unterstütze ich kleine Unternehmen und Selbstständige dabei, ihre Abläufe zu digitalisieren – indem ich die Software und Websites baue, die sie dafür brauchen. Mein technisches Fundament habe ich unter anderem in der Data-Science-Abteilung bei Porsche und beim Aufbau unseres Startups <a href="https://usegradias.ai/" target="_blank" rel="noopener">usegradias.ai</a> gesammelt.',
        en: 'Alongside my studies, I help small businesses and freelancers digitize their workflows by building the exact software and websites they need. I gained my technical foundation in the Data Science department at Porsche and by building our startup <a href="https://usegradias.ai/" target="_blank" rel="noopener">usegradias.ai</a>.'
      },
      p3: {
        de: "Durch mein ingenieurwissenschaftliches Studium gehe ich Probleme analytisch an. Ich schreibe keine dicken Berater-Konzepte, sondern programmiere Werkzeuge, die du direkt nutzen kannst und die dir im Alltag Zeit sparen.",
        en: "My engineering studies taught me to approach problems analytically. I don't write thick consulting reports — I build tools you can use right away and that save you time every day."
      },
      p4: {
        de: "Wenn ich nicht am Schreibtisch sitze, bin ich meistens sportlich unterwegs – im Gym, beim Laufen von 10 km bis zum Halbmarathon und am liebsten auf dem Rennrad. Außerdem koche ich gerne und lese viel – vor allem über Finanzen, Persönlichkeitsentwicklung und Psychologie.",
        en: "When I'm not at my desk, I'm usually out training – at the gym, running anything from 10K to a half marathon, and most of all on my road bike. I also enjoy cooking and love reading – especially about finance, self-development and psychology."
      },
      p5: {
        de: "Danke, dass du vorbeischaust – schreib mir einfach, wenn wir zusammen etwas bauen sollen!",
        en: "Thanks for stopping by — just drop me a message if we should build something together!"
      },

      techstack_eyebrow: { de: "Werkzeugkasten", en: "Toolbox" },
      techstack_h2: { de: "Kern-Technologien", en: "Core Technologies" },
      tech_cat_lang: { de: "Sprachen", en: "Languages" },
      tech_cat_field: { de: "Bereiche", en: "Fields" },
      tech_cat_fw: { de: "Frameworks", en: "Frameworks" },
      tech_cat_tools: { de: "Tools & Plattformen", en: "Tools & platforms" },
      tech_use: { de: "Damit arbeite ich", en: "What I work with" },
      tech_hint: { de: "Für Details über eine Technologie fahren oder tippen.", en: "Hover or tap a technology for details." },
      tg_data: { de: "Daten", en: "Data" },
      tg_viz: { de: "Visualisierung", en: "Visualization" },
      tg_ml: { de: "Machine Learning", en: "Machine learning" },
      tg_llm: { de: "LLMs & KI", en: "LLMs & AI" },
      tg_web: { de: "Web & APIs", en: "Web & APIs" },
      tg_env: { de: "Umgebung & Tests", en: "Environment & testing" },
      tg_ops: { de: "MLOps", en: "MLOps" },
      tech_java_note: {
        de: "Tutor für „Programmieren I: Java“ am KIT; Visualisierung von Dijkstras Algorithmus.",
        en: "Tutor for “Programming I: Java” at KIT; visualization of Dijkstra's algorithm."
      },
      tech_ml_note: {
        de: "Bachelorarbeit zu heavy-tailed Regularisierung in neuronalen Netzen (Note 1,0).",
        en: "Bachelor's thesis on heavy-tailed regularization in neural networks (grade 1.0)."
      },
      cs_eyebrow: { de: "Profil", en: "Profile" },
      cs_h3: { de: "Kern & Satelliten", en: "Core & satellites" },
      cs_p1: {
        de: "Mein Kern sind Daten: Statistik, Data Science, Machine Learning und Data Engineering. Darum kreisen zwei Satelliten, die ich aus Leidenschaft betreibe – Design und Full-Stack-Entwicklung.",
        en: "My core is data: statistics, data science, machine learning and data engineering. Two satellites orbit it that I pursue out of passion – design and full-stack development."
      },
      cs_b1: {
        de: "Ergebnisse so aufbereiten, dass sie verstanden werden – von der Visualisierung bis zur fertigen Oberfläche.",
        en: "Presenting results so they are understood – from the visualization to the finished interface."
      },
      cs_b2: {
        de: "Modelle und Pipelines nicht im Notebook liegen lassen, sondern als kleine Web-App oder API nutzbar machen.",
        en: "Not leaving models and pipelines in a notebook, but making them usable as a small web app or API."
      },
      cs_p2: {
        de: "So verstehe ich nicht nur die Daten, sondern bringe die Ergebnisse auch zu den Menschen, die damit arbeiten.",
        en: "So I don't just understand the data – I also get the results to the people who work with them."
      },
      cs_core_label: { de: "Kern", en: "Core" },
      cs_sat_label: { de: "Satellit", en: "Satellite" },
      cs_c1: { de: "Statistik", en: "Statistics" },
      cs_s1_title: { de: "Design", en: "Design" },
      cs_s1_t2: { de: "Kundenprojekte", en: "Client projects" },
      cs_s1_t3: { de: "Diese Website", en: "This website" },
      cs_s2_title: { de: "Full-Stack", en: "Full stack" },
      cs_s2_t1: { de: "Web-Apps", en: "Web apps" },
      cs_aria: {
        de: "Kern: Statistik, Data Science, Machine Learning, Data Engineering. Satelliten: Design und Full-Stack-Entwicklung.",
        en: "Core: statistics, data science, machine learning, data engineering. Satellites: design and full-stack development."
      },
      techstack_sub: {
        de: "Die Sprachen, Frameworks und Tools, die ich für meine Projekte nutze.",
        en: "The languages, frameworks, and tools I use to build my projects."
      },

      cv_eyebrow: { de: "Werdegang", en: "Track record" },
      cv_h2: { de: "Lebenslauf", en: "CV" },
      cv_sub: { de: "Studium, berufliche Stationen und Praktika.", en: "Studies, professional experience, and internships." },

      cv1_date: { de: "03/2021", en: "03/2021" },
      cv1_title: { de: "Abitur", en: "High School Diploma" },
      cv1_desc: {
        de: "Europa-Gymnasium Wörth · Abiturnote: 1,3<br>Leistungskurse: Mathematik, Physik, Sozialkunde.",
        en: "Europa Gymnasium Wörth · GPA: 1.3 (equivalent to an A)<br>Advanced Courses: Mathematics, Physics, Political Science."
      },
      cv2_date: { de: "10/2021 – 10/2022", en: "10/2021 – 10/2022" },
      cv2_title: { de: "Jurastudium", en: "Law Studies" },
      cv2_desc: { de: "Universität Heidelberg", en: "University of Heidelberg" },

      cv3_date: { de: "06/2022 – 09/2022", en: "06/2022 – 09/2022" },
      cv3_title: { de: "Praktikum bei der MTS Group", en: "Internship at MTS Group" },
      cv3_desc: {
        de: "Fischer Bikes · Category Management / Entwicklungsabteilung",
        en: "Fischer Bikes · Category Management / Development Department"
      },

      cv4_date: { de: "10/2022 – 03/2026", en: "10/2022 – 03/2026" },
      cv4_title: { de: "B.Sc. Wirtschaftsingenieurwesen", en: "B.Sc. Industrial Engineering" },
      cv4_desc: { de: "Karlsruher Institut für Technologie (KIT)", en: "Karlsruhe Institute of Technology (KIT)" },

      cv5_date: { de: "10/2023 – 03/2024", en: "10/2023 – 03/2024" },
      cv5_title: { de: 'Tutor — "Programmieren I: Java"', en: 'Tutor — "Programming I: Java"' },
      cv5_desc: {
        de: "AIFB — Institut für Angewandte Informatik und Formale Beschreibungsverfahren",
        en: "AIFB — Institute for Applied Informatics and Formal Description Methods"
      },

      cv6_date: { de: "seit 11/2023", en: "since 11/2023" },
      cv6_title: { de: "Mitglied bei LinkIT", en: "Member at LinkIT" },
      cv6_desc: { de: "Studentische Vereinigung für Data Science und ML", en: "Student Association for Data Science and ML" },

      cv7_date: { de: "04/2024 – 07/2024", en: "04/2024 – 07/2024" },
      cv7_title: { de: "Praktikant im Bereich Data Science bei Porsche", en: "Data Science Intern at Porsche" },
      cv7_desc: { de: "Fachbereich Data Science — Data.Driven.Quality", en: "Data Science Department — Data.Driven.Quality" },

      cv8_date: { de: "10/2024 – 04/2026", en: "10/2024 – 04/2026" },
      cv8_title: { de: "Werkstudent bei Porsche", en: "Working Student at Porsche" },
      cv8_desc: { de: "Fachbereich Data Science — Data.Driven.Quality", en: "Data Science Department — Data.Driven.Quality" },

      cv9_date: { de: "seit 12/2025", en: "since 12/2025" },
      cv9_title: { de: "Mitgründer von usegradias.ai", en: "Co-Founder at usegradias.ai" },
      cv9_desc: { de: "Aufbau von usegradias.ai", en: "Building usegradias.ai" },

      cv10_date: { de: "03/2026", en: "03/2026" },
      cv10_title: { de: "Bachelorarbeit — Note: 1,0", en: "Bachelor's Thesis — Grade: 1.0" },
      cv10_desc: {
        de: '"Layer-wise Weight Distributions in Neural Networks and Explicit Heavy-Tailed Regularization"',
        en: '"Layer-wise Weight Distributions in Neural Networks and Explicit Heavy-Tailed Regularization"'
      },

      cv11_date: { de: "seit 04/2026", en: "since 04/2026" },
      cv11_title: { de: "M.Sc. Wirtschaftsingenieurwesen", en: "M.Sc. Industrial Engineering" },
      cv11_desc: { de: "Karlsruher Institut für Technologie (KIT)", en: "Karlsruhe Institute of Technology (KIT)" },

      projects_eyebrow: { de: "Projekte", en: "Side projects" },
      projects_h2: { de: "Weitere Arbeiten", en: "Other Work" },
      projects_sub: {
        de: "Studienprojekte und persönliche Entwicklungen, die meine technische Bandbreite zeigen.",
        en: "University coursework and personal projects that show the breadth of my technical skills."
      },
      techlabel: { de: "technologien", en: "technologies" },

      proj1_desc: {
        de: "Eine interaktive Visualisierung von Dijkstras Shortest-Path-Algorithmus.",
        en: "An interactive visualization of Dijkstra's shortest-path algorithm."
      },
      proj1_tag: { de: "Datenstrukturen & Algorithmen", en: "data structures & algorithms" },

      proj2_desc: {
        de: "Verwandelt eine URL mit Laufergebnissen automatisch in einen Bericht — erstellt mit Quarto, um Pace- und Leistungsdaten aus Laufwettbewerben sichtbar zu machen.",
        en: "Turns a race-results URL into an automated report — built with Quarto to surface pacing and performance insights from running races."
      },
      proj2_tag: { de: "Datenvisualisierung & Reporting", en: "data visualization & reporting" },

      proj3_title: { de: "Straßenverkehrslärm", en: "Road Traffic Noise" },
      proj3_desc: {
        de: "Ein Universitätsprojekt zur Analyse von Straßenverkehrslärm-Daten.",
        en: "A university project analyzing road traffic noise data."
      },
      proj3_tag: { de: "Universitätsprojekt", en: "university project" },

      proj4_desc: {
        de: "Eine React + Vite App zum Durchsuchen einer Filmdatenbank, mit einem Appwrite-Backend, das die meistgesuchten Titel in einem Live-Ranking erfasst.",
        en: "A React + Vite app for browsing a movie database, with an Appwrite backend that tracks the most-searched titles into a live ranking."
      },

      proj5_desc: {
        de: "Ein Universitätsprojekt zur Erkennung von Lochfraß (Pitting) in der Produktion anhand von Live-Daten, mit Streamlit-Dashboard und automatischen E-Mail-Warnungen.",
        en: "A university project detecting pitting defects in production from live data, with a Streamlit dashboard and automatic email alerts."
      },
      proj5_tag: { de: "Vorausschauende Qualitätsüberwachung", en: "predictive quality monitoring" },

      proj6_desc: {
        de: "Unser Startup – gemeinsam gegründet im Dezember 2025.",
        en: "Our startup — co-founded in December 2025."
      },
      proj6_link: { de: "usegradias.ai besuchen →", en: "visit usegradias.ai →" }
    }
  };

  function get(key) {
    var parts = key.split(".");
    var node = dict;
    for (var i = 0; i < parts.length; i++) {
      node = node ? node[parts[i]] : undefined;
    }
    return node;
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var entry = get(el.getAttribute("data-i18n"));
      if (entry && entry[lang] != null) el.textContent = entry[lang];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var entry = get(el.getAttribute("data-i18n-html"));
      if (entry && entry[lang] != null) el.innerHTML = entry[lang];
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      // format: "attr:key" e.g. data-i18n-attr="alt:home.teaser_img_alt"
      var spec = el.getAttribute("data-i18n-attr").split(":");
      var attr = spec[0], key = spec[1];
      var entry = get(key);
      if (entry && entry[lang] != null) el.setAttribute(attr, entry[lang]);
    });

    var titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) {
      var titleEntry = get(titleEl.getAttribute("data-i18n-title"));
      if (titleEntry && titleEntry[lang] != null) document.title = titleEntry[lang];
    }

    var metaEl = document.querySelector('meta[name="description"][data-i18n-content]');
    if (metaEl) {
      var metaEntry = get(metaEl.getAttribute("data-i18n-content"));
      if (metaEntry && metaEntry[lang] != null) metaEl.setAttribute("content", metaEntry[lang]);
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      var other = lang === "de" ? "en" : "de";
      toggle.textContent = other.toUpperCase();
      toggle.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch umschalten");
    }
  }

  // lookup for scripts that build text at runtime (e.g. the contact chat); "{name}" placeholders are filled from vars
  window.siteT = function (key, vars) {
    var entry = get(key);
    var lang = document.documentElement.lang === "en" ? "en" : "de";
    var text = entry && entry[lang] != null ? entry[lang] : key;
    return text.replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  };

  var initialLang = "de";
  try {
    var stored = localStorage.getItem(LANG_KEY);
    if (stored === "de" || stored === "en") initialLang = stored;
  } catch (e) { /* storage unavailable */ }

  applyLanguage(initialLang);

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("lang-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var current = document.documentElement.lang === "en" ? "en" : "de";
      var next = current === "de" ? "en" : "de";
      applyLanguage(next);
      try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* storage unavailable */ }
    });
  });
})();
