import React from "react";

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <div className="brand">
            <div className="logo">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7c3-2 6-2 9 0 3-2 6-2 9 0v10c-3-2-6-2-9 0-3-2-6-2-9 0V7z" fill="#0b6ef6"/>
                <circle cx="12" cy="10" r="2" fill="#16a34a"/>
              </svg>
            </div>
            <div>
              <h1>SchoolAssistent</h1>
              <div className="tag">Voor elk tussenuur een oplossing</div>
            </div>
          </div>
          <nav className="nav">
            <a href="#diensten">Diensten</a>
            <a href="#over">Over</a>
            <a href="#contact">Contact</a>
            <a className="btn" href="#aanvragen">Vraag inzet aan</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <div>
            <h2>Snel inzetbare surveillanten en bijlesgevers</h2>
            <p>Heeft u een tussenuur, uitval of last-minute behoefte aan toezicht of bijles? SchoolAssistent levert betrouwbare professionals met geldige VOG — inzet binnen 60 minuten mogelijk.</p>
            <div className="actions">
              <a className="primary" href="#aanvragen">Vraag inzet aan</a>
              <a className="secondary" href="#contact">Neem contact op</a>
            </div>
          </div>
          <div className="hero-card">
            <div className="logo-large">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7c3-2 6-2 9 0 3-2 6-2 9 0v10c-3-2-6-2-9 0-3-2-6-2-9 0V7z" fill="#0b6ef6" />
                <circle cx="12" cy="10" r="2" fill="#16a34a" />
              </svg>
            </div>
            <h3>SchoolAssistent</h3>
            <p>Voor elk tussenuur een oplossing</p>
          </div>
        </section>

        <section id="diensten" className="grid3">
          <div className="card">
            <h4>Surveillanten</h4>
            <p>Betrouwbare surveillanten voor toetsen en examens met duidelijke instructies en eerlijke tarieven.</p>
          </div>
          <div className="card">
            <h4>Invallers & toezicht</h4>
            <p>Snelle vervanging bij uitval of extra toezicht tijdens pauzes en tussenuren.</p>
          </div>
          <div className="card">
            <h4>Bijles & begeleiding</h4>
            <p>Bijles één-op-één of in kleine groepen, afgestemd op de wensen van uw school.</p>
          </div>
        </section>

        <section id="over" className="how">
          <h3>Hoe het werkt</h3>
          <div className="steps">
            <div className="step">
              <strong>1. Vraag indienen</strong>
              <p>Vul het aanvraagformulier in of bel ons met uw verzoek.</p>
            </div>
            <div className="step">
              <strong>2. Match & dispatch</strong>
              <p>Wij koppelen een geschikte begeleider en bevestigen binnen korte tijd.</p>
            </div>
            <div className="step">
              <strong>3. Uitvoering</strong>
              <p>De begeleider komt op locatie en voert de taak uit volgens uw instructies.</p>
            </div>
          </div>
        </section>

        <section id="aanvragen" className="form-section">
          <h3>Vraag direct inzet aan</h3>
          <form onSubmit={(e)=>{e.preventDefault(); alert('Formulier (demo): we ontvangen uw aanvraag.')}}>
            <div className="grid2">
              <input required name="school" placeholder="Naam school" />
              <input required name="contact" placeholder="Contactpersoon + functie" />
              <input required name="phone" placeholder="Telefoonnummer" />
              <input required name="email" placeholder="E-mailadres" />
              <select name="service">
                <option>Surveillanten</option>
                <option>Invallers / toezicht</option>
                <option>Bijles / huiswerkbegeleiding</option>
                <option>Noodinzet</option>
              </select>
              <textarea name="message" placeholder="Gewenste datum / toelichting" />
            </div>
            <button className="submit" type="submit">Verstuur aanvraag</button>
          </form>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <div>
            <h4>SchoolAssistent</h4>
            <p>Voor elk tussenuur een oplossing</p>
          </div>
          <div>
            <h5>Contact</h5>
            <p>xxxx</p>
            <p>06-xxxxx</p>
            <p>Administratie@SchoolAssistent.nl</p>
            <p>www.schoolassistent.nl</p>
          </div>
          <div>
            <h5>Snel naar</h5>
            <a href="#diensten">Diensten</a><br/>
            <a href="#over">Hoe het werkt</a><br/>
            <a href="#aanvragen">Aanvraagformulier</a>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} SchoolAssistent — Alle rechten voorbehouden</div>
      </footer>
    </div>
  );
}
