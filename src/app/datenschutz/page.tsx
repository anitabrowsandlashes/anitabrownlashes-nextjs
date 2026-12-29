import type { Metadata } from "next";
import { business } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzerklärung gemäß DSGVO.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="mb-2 font-serif text-xl text-ink">{title}</h2>
      {children}
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p>
      <a className="underline underline-offset-2 hover:text-orchid" href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </p>
  );
}

export default function DatenschutzPage() {
  return (
    <div className="pb-24 pt-36 md:pt-44">
      <div className="container-studio max-w-3xl">
        <span className="eyebrow">Rechtliches</span>
        <h1 className="mb-12 mt-4 font-serif text-4xl text-ink md:text-5xl">
          Datenschutzerklärung
        </h1>

        <div className="space-y-10 text-[0.95rem] leading-relaxed text-ink-soft">
          <p>
            Diese Datenschutzerklärung informiert Sie darüber, welche personenbezogenen Daten beim
            Besuch dieser Website und bei der Kontaktaufnahme mit uns verarbeitet werden. Grundlage
            sind die Datenschutz-Grundverordnung (DSGVO), das österreichische Datenschutzgesetz (DSG)
            und das Telekommunikationsgesetz 2021 (TKG 2021).
          </p>

          <Section title="1. Verantwortliche">
            <p>
              {business.name} · {business.legalName}
              <br />
              Inhaberin: Anita Lakatos
              <br />
              {business.address.street}
              <br />
              {business.address.zip} {business.address.city}, Österreich
              <br />
              E-Mail: <a className="hover:text-orchid" href={business.emailHref}>{business.email}</a>
              <br />
              Telefon: <a className="hover:text-orchid" href={business.phoneHref}>{business.phone}</a>
            </p>
          </Section>

          <Section title="2. Bereitstellung der Website">
            <p>
              Diese Website wird über Cloudflare Pages bereitgestellt (Cloudflare, Inc., 101 Townsend
              St, San Francisco, CA 94107, USA). Bei jedem Aufruf verarbeitet Cloudflare technische
              Verbindungsdaten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browserdaten, um die
              Website sicher und zuverlässig auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1
              lit. f DSGVO). Cloudflare handelt dabei als Auftragsverarbeiter; das Data Processing
              Addendum (DPA) ist Bestandteil der Nutzungsbedingungen von Cloudflare. Treten beim
              Verbindungsaufbau Fehler auf, kann Ihr Browser einen technischen Fehlerbericht an
              Cloudflare senden (Network Error Logging).
            </p>
            <p>
              Anfragen werden im weltweiten Netz von Cloudflare bearbeitet; eine Übermittlung in die
              USA ist dabei möglich. Cloudflare ist nach eigenen Angaben nach dem EU-US Data Privacy
              Framework zertifiziert (Angemessenheitsbeschluss der EU-Kommission) und verwendet
              ergänzend die EU-Standardvertragsklauseln.
            </p>
            <p>
              Schriftarten und Bilder liefern wir selbst aus. Es wird dafür keine Verbindung zu Google
              Fonts oder anderen externen Anbietern hergestellt.
            </p>
            <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Datenschutz bei Cloudflare</ExternalLink>
            <ExternalLink href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare Data Processing Addendum</ExternalLink>
          </Section>

          <Section title="3. Kontakt per E-Mail, Telefon und WhatsApp">
            <p>
              Wenn Sie uns kontaktieren, verarbeiten wir Ihre Kontaktdaten und Ihre Nachricht, um Ihre
              Anfrage zu beantworten und gegebenenfalls einen Termin zu vereinbaren. Rechtsgrundlage
              sind vorvertragliche oder vertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO), sonst
              unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f
              DSGVO). Die Angabe Ihrer Daten ist freiwillig; ohne sie können wir Ihre Anfrage jedoch
              nicht beantworten. Ein Kontaktformular gibt es auf dieser Website nicht.
            </p>
            <p>
              Unser E-Mail-Postfach wird von der IONOS SE, Elgendorfer Straße 57, 56410 Montabaur,
              Deutschland, betrieben.
            </p>
            <p>
              WhatsApp öffnet sich erst, wenn Sie einen WhatsApp-Link anklicken. Wenn Sie uns darüber
              schreiben, werden insbesondere Ihre Telefonnummer, Ihr WhatsApp-Name und Ihre Nachricht
              verarbeitet. Anbieter im Europäischen Wirtschaftsraum ist die WhatsApp Ireland Limited.
              WhatsApp (Meta) kann Daten auch in den USA verarbeiten und stützt sich dafür nach
              eigenen Angaben auf das EU-US Data Privacy Framework bzw. Standardvertragsklauseln.
            </p>
            <ExternalLink href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/">Datenschutz bei IONOS</ExternalLink>
            <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">Datenschutz bei WhatsApp</ExternalLink>
          </Section>

          <Section title="4. Terminbuchung über Treatwell">
            <p>
              Für Online-Terminbuchungen verlinken wir auf die Buchungsplattform Treatwell. Auf
              unserer Website ist kein Treatwell-Widget oder Tracking-Script eingebunden; eine
              Verbindung wird erst hergestellt, wenn Sie den Buchungslink anklicken. Für die
              Verarbeitung auf der Plattform gelten die Datenschutzbestimmungen von Treatwell. Wenn Sie
              über Treatwell einen Termin bei uns buchen, gibt Treatwell Ihre Buchungsdaten an uns
              weiter. Wir verarbeiten sie, um Ihren Termin zu planen und durchzuführen (Art. 6 Abs. 1
              lit. b DSGVO).
            </p>
            <ExternalLink href="https://www.treatwell.at/info/datenschutzrichtlinien/">Datenschutz bei Treatwell</ExternalLink>
          </Section>

          <Section title="5. Google Maps">
            <p>
              Sie können sich unseren Standort auf einer Karte von Google Maps anzeigen lassen. Die
              Karte wird nicht automatisch geladen. Solange Sie nicht auf „Karte laden“ klicken, wird
              für die Karte keine Verbindung zu Google hergestellt.
            </p>
            <p>
              Wenn Sie die Karte laden, werden Daten an Google übertragen, insbesondere Ihre
              IP-Adresse und technische Angaben zu Ihrem Gerät und Browser. Google kann dabei auch
              Cookies oder ähnliche Technologien verwenden. Anbieter im Europäischen Wirtschaftsraum
              ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Eine
              Übermittlung an die Google LLC in den USA ist möglich; Google ist nach eigenen Angaben nach
              dem EU-US Data Privacy Framework zertifiziert.
            </p>
            <p>
              Rechtsgrundlage ist Ihre Einwilligung durch den Klick auf „Karte laden“ (Art. 6 Abs. 1
              lit. a DSGVO, § 165 Abs. 3 TKG 2021). Die Einwilligung wird nicht gespeichert. Sie
              können sie jederzeit widerrufen, indem Sie unter der Karte auf „Karte ausblenden“
              klicken oder die Seite neu laden bzw. verlassen. Bereits an Google übermittelte Daten
              werden dadurch nicht zurückgeholt.
            </p>
            <ExternalLink href="https://policies.google.com/privacy">Datenschutz bei Google</ExternalLink>
          </Section>

          <Section title="6. Externe Links (Google Maps, Instagram, Facebook)">
            <p>
              Links zu Google Maps, Instagram, Facebook und anderen Seiten öffnen sich erst nach Ihrem
              Klick in einem neuen Fenster; vorher werden über diese Links keine Daten an die Anbieter
              übertragen. Es werden keine Social-Media-Inhalte oder Plugins eingebettet. Nach dem
              Klick gelten die Datenschutzbestimmungen des jeweiligen Anbieters; Übermittlungen in die
              USA sind möglich.
            </p>
          </Section>

          <Section title="7. Cookies und Browser-Speicher">
            <p>
              Diese Website setzt selbst keine Cookies und verwendet keine Analyse-, Tracking- oder
              Marketingtools. Cloudflare kann zur Abwehr von Angriffen im Einzelfall ein technisch
              notwendiges Sicherheits-Cookie setzen.
            </p>
            <p>
              Wenn Sie den Hinweis zur lokalen Speicherung mit „Verstanden“ schließen, speichert Ihr
              Browser den Vermerk „cookie_notice_dismissed = true“ im lokalen Speicher (localStorage),
              damit der Hinweis nicht erneut erscheint. Der Vermerk wird nicht an uns übertragen und
              bleibt gespeichert, bis Sie die Websitedaten in Ihrem Browser löschen.
            </p>
          </Section>

          <Section title="8. Empfänger">
            <ul className="list-disc space-y-1 pl-5">
              <li>Cloudflare (Bereitstellung der Website, Auftragsverarbeiter)</li>
              <li>IONOS (E-Mail-Postfach)</li>
              <li>WhatsApp/Meta (wenn Sie uns über WhatsApp schreiben)</li>
              <li>Google (nur wenn Sie die Karte laden)</li>
              <li>Behörden und Gerichte, soweit gesetzlich erforderlich</li>
            </ul>
          </Section>

          <Section title="9. Speicherdauer">
            <p>
              Wir speichern Anfragen so lange, wie es für ihre Bearbeitung und allfällige Anschlussfragen
              erforderlich ist, und darüber hinaus, soweit gesetzliche Aufbewahrungspflichten
              bestehen (z. B. für Rechnungen sieben Jahre nach § 132 BAO). Technische Verbindungsdaten speichert
              Cloudflare nur für Betrieb und Sicherheit; Umfang und Dauer richten sich nach den
              Einstellungen des Cloudflare-Kontos und den Vorgaben von Cloudflare.
            </p>
          </Section>

          <Section title="10. Ihre Rechte">
            <p>
              Sie haben nach Maßgabe der DSGVO das Recht auf Auskunft (Art. 15), Berichtigung (Art.
              16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20) sowie
              das Recht, eine erteilte Einwilligung mit Wirkung für die Zukunft zu widerrufen (Art. 7
              Abs. 3). Schreiben Sie dazu an{" "}
              <a className="hover:text-orchid" href={business.emailHref}>{business.email}</a>.
            </p>
            <p>
              <strong className="text-ink">Widerspruchsrecht:</strong> Soweit wir Daten auf Grundlage
              berechtigter Interessen verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), können Sie aus
              Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art.
              21 DSGVO).
            </p>
          </Section>

          <Section title="11. Beschwerderecht">
            <p>
              Sie können sich bei der österreichischen Datenschutzbehörde beschweren: Barichgasse
              40–42, 1030 Wien.
            </p>
            <ExternalLink href="https://www.dsb.gv.at">Österreichische Datenschutzbehörde</ExternalLink>
          </Section>

          <p className="text-sm">Stand: Dezember 2026</p>
        </div>
      </div>
    </div>
  );
}
