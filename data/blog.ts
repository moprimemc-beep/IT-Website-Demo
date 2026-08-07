import type { BlogPost } from "@/types";
import type { Locale } from "@/lib/i18n";

const de: BlogPost[] = [
  {
    slug: "cybersecurity-trends-2026",
    title: "Cybersecurity Trends 2026: Worauf Unternehmen jetzt achten sollten",
    excerpt:
      "Angriffsflächen verändern sich schneller als viele Sicherheitskonzepte. Ein Überblick über die Entwicklungen, die IT-Verantwortliche 2026 im Blick behalten sollten.",
    category: "Cybersecurity",
    date: "2026-01-14",
    readingTime: "6 Min. Lesezeit",
    author: "Max Schneider",
    content: [
      "Die Angriffsfläche von Unternehmen wächst mit jedem neuen Cloud-Dienst, jeder neuen Integration und jedem zusätzlichen Endgerät. Für 2026 zeichnet sich ab, dass Sicherheitskonzepte nicht mehr als einmaliges Projekt, sondern als kontinuierlicher Prozess verstanden werden müssen.",
      "Ein zentrales Thema bleibt die Absicherung von Identitäten. Klassische Perimeter-Sicherheit verliert an Bedeutung, während Zugriffskontrolle auf Ebene einzelner Nutzer:innen, Geräte und Anwendungen wichtiger wird. Wer Zugriffsrechte nicht regelmäßig überprüft, sammelt über Jahre unbemerkt Risiken an.",
      "Auch die Absicherung von Lieferketten rückt stärker in den Fokus. Software besteht heute aus vielen Komponenten Dritter – von Open-Source-Bibliotheken bis zu externen APIs. Ein tragfähiges Sicherheitskonzept muss diese Abhängigkeiten sichtbar machen, statt sie zu ignorieren.",
      "Gleichzeitig verändert sich die Angreiferseite: Automatisierte Angriffswerkzeuge senken die Einstiegshürde für Angriffe auf kleinere und mittlere Unternehmen, die früher seltener im Fokus standen. Security-Konzepte, die früher nur für Großunternehmen sinnvoll erschienen, werden dadurch auch für den Mittelstand relevant.",
      "Für Unternehmen bedeutet das konkret: regelmäßige Audits statt einmaliger Prüfungen, klar dokumentierte Zuständigkeiten für den Ernstfall und eine Sicherheitskultur, die über die IT-Abteilung hinausgeht. Technologie allein löst kein Sicherheitsproblem, wenn Prozesse und Verantwortlichkeiten fehlen.",
    ],
  },
  {
    slug: "ki-im-mittelstand",
    title: "KI im Mittelstand: Zwischen Erwartung und sinnvollem Einsatz",
    excerpt:
      "Künstliche Intelligenz wird oft als Allzwecklösung dargestellt. Ein nüchterner Blick darauf, wo KI im Mittelstand tatsächlich Wirkung entfaltet.",
    category: "Künstliche Intelligenz",
    date: "2025-11-03",
    readingTime: "5 Min. Lesezeit",
    author: "Sophia Keller",
    content: [
      "Kaum ein Thema wird derzeit so hoch gehandelt wie künstliche Intelligenz. Für mittelständische Unternehmen stellt sich weniger die Frage, ob KI eingesetzt werden sollte, sondern wo sie tatsächlich einen konkreten Unterschied macht.",
      "Die größten Effekte zeigen sich bislang dort, wo klar abgegrenzte, wiederkehrende Aufgaben automatisiert werden: die Vorverarbeitung von Dokumenten, die Kategorisierung von Anfragen oder die Unterstützung bei der Datenauswertung. Diese Anwendungen liefern nachvollziehbare Ergebnisse und lassen sich schrittweise einführen.",
      "Weniger überzeugend sind Projekte, die KI ohne konkreten Anwendungsfall einführen wollen, nur weil das Thema präsent ist. Ohne klar definiertes Problem fehlt die Grundlage, um den tatsächlichen Nutzen später zu bewerten.",
      "Ein oft unterschätzter Faktor ist die Datenqualität. Ein KI-System kann nur so gut arbeiten wie die Daten, mit denen es umgeht. Unternehmen, die zuerst in strukturierte, saubere Daten investieren, schaffen die eigentliche Grundlage für spätere Automatisierung.",
      "Unser Ansatz bei der Einführung von KI-Lösungen ist deshalb bewusst schrittweise: einen klar abgegrenzten Anwendungsfall wählen, Ergebnisse messen, und erst danach die nächste Ausbaustufe angehen.",
    ],
  },
  {
    slug: "cloud-migration-leicht-gemacht",
    title: "Cloud-Migration leicht gemacht: Ein realistischer Fahrplan",
    excerpt:
      "Eine Cloud-Migration scheitert selten an der Technik – sondern an fehlender Planung. So gelingt der Umzug ohne Betriebsunterbrechung.",
    category: "Cloud",
    date: "2025-09-22",
    readingTime: "7 Min. Lesezeit",
    author: "Julia Hartmann",
    content: [
      "Viele Unternehmen zögern eine Cloud-Migration hinaus, weil sie Ausfälle im laufenden Betrieb befürchten. Diese Sorge ist berechtigt – aber sie lässt sich mit einer durchdachten Planung deutlich reduzieren.",
      "Der erste Schritt ist eine ehrliche Bestandsaufnahme: Welche Systeme bestehen, welche Abhängigkeiten gibt es zwischen ihnen, und welche Anwendungen lassen sich unkompliziert verschieben? Nicht jedes System muss sofort migriert werden – manche profitieren von einer schrittweisen Ablösung.",
      "Anschließend folgt die Entscheidung für ein Zielmodell: vollständige Cloud-Infrastruktur, hybride Ansätze oder Private Cloud. Diese Entscheidung hängt von regulatorischen Anforderungen, bestehenden Investitionen und der IT-Strategie des Unternehmens ab – eine pauschale Antwort gibt es nicht.",
      "Bei der eigentlichen Migration hat sich ein stufenweises Vorgehen bewährt: zunächst unkritische Systeme, dann schrittweise komplexere Anwendungen, begleitet von Monitoring und einem klaren Rollback-Plan für den Fall, dass etwas nicht wie erwartet funktioniert.",
      "Nach der Migration beginnt die eigentliche Optimierungsarbeit: Kosten im Blick behalten, ungenutzte Ressourcen abbauen und Backup-Konzepte regelmäßig testen. Eine Cloud-Migration ist kein einmaliges Projekt, sondern der Start eines neuen Betriebsmodells.",
    ],
  },
  {
    slug: "zero-trust-erklaert",
    title: "Zero Trust erklärt: Kein Trend, sondern ein Umdenken",
    excerpt:
      "Zero Trust wird oft als Produkt verkauft, ist aber vor allem ein Sicherheitsprinzip. Was hinter dem Konzept wirklich steckt.",
    category: "Cybersecurity",
    date: "2025-07-08",
    readingTime: "5 Min. Lesezeit",
    author: "Max Schneider",
    content: [
      "Zero Trust klingt nach einem weiteren Marketingbegriff der Sicherheitsbranche – ist im Kern aber ein einfaches Prinzip: Kein Zugriff wird automatisch als vertrauenswürdig eingestuft, nur weil er aus dem internen Netzwerk kommt.",
      "Klassische Sicherheitsmodelle gehen davon aus, dass innerhalb des Firmennetzwerks ein gewisses Grundvertrauen besteht. Das war in Zeiten fester Bürostandorte praktikabel. In einer Welt aus Homeoffice, Cloud-Diensten und mobilen Geräten trägt diese Annahme jedoch nicht mehr.",
      "Zero Trust ersetzt dieses Grundvertrauen durch konsequente Prüfung: jede Anfrage wird authentifiziert, autorisiert und protokolliert – unabhängig davon, woher sie kommt. Das betrifft Nutzer:innen genauso wie Anwendungen und Geräte.",
      "In der Praxis bedeutet die Einführung von Zero Trust selten den kompletten Austausch bestehender Systeme. Häufig beginnt sie mit kleineren Schritten: konsequenter Einsatz von Mehrfaktor-Authentifizierung, feingranularen Zugriffsrechten und besserer Sichtbarkeit darüber, wer worauf zugreift.",
      "Entscheidend ist, Zero Trust als fortlaufenden Prozess zu verstehen und nicht als einmalig abgeschlossenes Projekt. Zugriffsrechte verändern sich mit der Zeit – ein Sicherheitskonzept muss diese Entwicklung aktiv begleiten.",
    ],
  },
  {
    slug: "devops-best-practices",
    title: "DevOps Best Practices: Was in der Praxis wirklich funktioniert",
    excerpt:
      "DevOps ist mehr als ein Werkzeug-Stack. Welche Prinzipien den Unterschied zwischen Theorie und funktionierendem Alltag ausmachen.",
    category: "DevOps",
    date: "2025-05-19",
    readingTime: "6 Min. Lesezeit",
    author: "Leon Fischer",
    content: [
      "DevOps wird häufig auf eine Werkzeugliste reduziert: CI/CD-Pipeline, Container, Infrastructure as Code. Diese Werkzeuge sind wichtig – aber sie entfalten erst Wirkung, wenn die dahinterliegende Zusammenarbeit zwischen Entwicklung und Betrieb tatsächlich funktioniert.",
      "Ein zentraler Erfolgsfaktor ist geteilte Verantwortung: Teams, die Software entwickeln, sollten auch an ihrem Betrieb beteiligt sein. Das verändert, wie Entscheidungen getroffen werden – Stabilität wird nicht mehr an eine andere Abteilung delegiert.",
      "Kleine, häufige Releases haben sich gegenüber seltenen Großreleases bewährt. Sie reduzieren das Risiko einzelner Änderungen und erleichtern es, Fehler frühzeitig einzugrenzen, statt sie in einem großen Deployment zu suchen.",
      "Automatisierte Tests und Monitoring sind dabei keine Kür, sondern Voraussetzung. Ohne verlässliche Rückmeldung aus dem Betrieb fehlt die Grundlage, um Releases mit Zuversicht häufiger auszuliefern.",
      "Der größte Hebel liegt oft nicht in der Technik, sondern in der Kommunikation: klare Verantwortlichkeiten, dokumentierte Prozesse für den Ernstfall und ein Team, das Fehler als Lernquelle statt als Schuldfrage behandelt.",
    ],
  },
];

const en: BlogPost[] = [
  {
    slug: "cybersecurity-trends-2026",
    title: "Cybersecurity Trends 2026: What Businesses Should Watch Now",
    excerpt:
      "Attack surfaces are changing faster than many security strategies can keep up with. An overview of the developments IT leaders should keep an eye on in 2026.",
    category: "Cybersecurity",
    date: "2026-01-14",
    readingTime: "6 min read",
    author: "Max Schneider",
    content: [
      "A company's attack surface grows with every new cloud service, every new integration, and every additional device. Heading into 2026, it's clear that security needs to be treated as an ongoing process rather than a one-off project.",
      "Identity protection remains a central theme. Classic perimeter security is losing relevance, while access control at the level of individual users, devices, and applications is becoming more important. Companies that don't regularly review access rights quietly accumulate risk over the years.",
      "Supply chain security is also moving further into focus. Modern software is made up of many third-party components — from open-source libraries to external APIs. A resilient security strategy has to make these dependencies visible instead of ignoring them.",
      "At the same time, the attacker side is changing: automated attack tooling is lowering the barrier to entry for attacks on smaller and mid-sized companies, which used to be targeted less often. Security practices that once made sense only for large enterprises are becoming relevant for the mid-market too.",
      "In concrete terms, that means: regular audits instead of one-off checks, clearly documented responsibilities for when something goes wrong, and a security culture that extends beyond the IT department. Technology alone doesn't solve a security problem if processes and ownership are missing.",
    ],
  },
  {
    slug: "ki-im-mittelstand",
    title: "AI in Mid-Sized Companies: Between Hype and Practical Use",
    excerpt:
      "Artificial intelligence is often pitched as a cure-all. A sober look at where AI actually makes a difference for mid-sized companies.",
    category: "Artificial Intelligence",
    date: "2025-11-03",
    readingTime: "5 min read",
    author: "Sophia Keller",
    content: [
      "Few topics are currently hyped as much as artificial intelligence. For mid-sized companies, the real question isn't whether to use AI, but where it actually makes a concrete difference.",
      "The biggest effects so far show up where clearly defined, recurring tasks get automated: pre-processing documents, categorizing requests, or supporting data analysis. These applications produce traceable results and can be introduced step by step.",
      "Less convincing are projects that introduce AI without a concrete use case, just because the topic is everywhere. Without a clearly defined problem, there's no basis to evaluate the actual benefit later on.",
      "An often underestimated factor is data quality. An AI system can only work as well as the data it's given. Companies that invest in structured, clean data first are laying the real foundation for automation down the line.",
      "That's why our approach to introducing AI solutions is deliberately incremental: pick a clearly scoped use case, measure the results, and only then move on to the next stage.",
    ],
  },
  {
    slug: "cloud-migration-leicht-gemacht",
    title: "Cloud Migration Made Simple: A Realistic Roadmap",
    excerpt:
      "A cloud migration rarely fails because of the technology — it fails because of missing planning. Here's how to move without disrupting operations.",
    category: "Cloud",
    date: "2025-09-22",
    readingTime: "7 min read",
    author: "Julia Hartmann",
    content: [
      "Many companies delay a cloud migration because they fear disruptions to live operations. That concern is valid — but careful planning can reduce it significantly.",
      "The first step is an honest stocktake: which systems exist, what dependencies run between them, and which applications can move without much friction? Not every system needs to migrate right away — some benefit from a gradual phase-out instead.",
      "Next comes the decision on a target model: full cloud infrastructure, a hybrid approach, or a private cloud. That decision depends on regulatory requirements, existing investments, and the company's IT strategy — there's no one-size-fits-all answer.",
      "For the migration itself, a staged approach has proven effective: start with non-critical systems, then gradually move more complex applications, backed by monitoring and a clear rollback plan in case something doesn't go as expected.",
      "After the migration, the real optimization work begins: keeping an eye on costs, decommissioning unused resources, and regularly testing backup concepts. A cloud migration isn't a one-off project — it's the start of a new operating model.",
    ],
  },
  {
    slug: "zero-trust-erklaert",
    title: "Zero Trust Explained: Not a Trend, But a Shift in Thinking",
    excerpt:
      "Zero Trust is often sold as a product, but at its core it's a security principle. What's actually behind the concept.",
    category: "Cybersecurity",
    date: "2025-07-08",
    readingTime: "5 min read",
    author: "Max Schneider",
    content: [
      "Zero Trust sounds like another marketing term from the security industry — but at its core, it's a simple principle: no access is automatically trusted just because it comes from inside the corporate network.",
      "Classic security models assume a certain baseline of trust within the company network. That was practical back when everyone worked from fixed office locations. In a world of remote work, cloud services, and mobile devices, that assumption no longer holds.",
      "Zero Trust replaces that baseline trust with consistent verification: every request is authenticated, authorized, and logged — regardless of where it comes from. That applies to users just as much as to applications and devices.",
      "In practice, adopting Zero Trust rarely means replacing every existing system at once. It usually starts with smaller steps: consistent use of multi-factor authentication, fine-grained access rights, and better visibility into who's accessing what.",
      "What matters most is treating Zero Trust as an ongoing process rather than a one-time completed project. Access rights change over time — a security strategy has to actively keep pace with that.",
    ],
  },
  {
    slug: "devops-best-practices",
    title: "DevOps Best Practices: What Actually Works in Practice",
    excerpt:
      "DevOps is more than a toolchain. The principles that separate theory from a functioning day-to-day.",
    category: "DevOps",
    date: "2025-05-19",
    readingTime: "6 min read",
    author: "Leon Fischer",
    content: [
      "DevOps is often reduced to a list of tools: a CI/CD pipeline, containers, infrastructure as code. Those tools matter — but they only pay off once the collaboration between development and operations behind them actually works.",
      "A key success factor is shared ownership: teams that build software should also be involved in running it. That changes how decisions get made — stability is no longer something you hand off to another department.",
      "Small, frequent releases have proven more effective than rare, large ones. They reduce the risk of any single change and make it easier to isolate issues early, instead of hunting for them inside one big deployment.",
      "Automated testing and monitoring aren't a nice-to-have here — they're a prerequisite. Without reliable feedback from production, there's no basis for shipping releases more often with confidence.",
      "The biggest lever is often not technology but communication: clear ownership, documented processes for when things go wrong, and a team that treats mistakes as a source of learning rather than blame.",
    ],
  },
];

export function getBlogPosts(locale: Locale): BlogPost[] {
  return locale === "de" ? de : en;
}
