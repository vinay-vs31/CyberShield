import React, { useMemo, useState } from 'react';
import {
  Shield, Menu, X, PhoneCall, Globe, Search, KeyRound, BookOpen, Award,
  HeartHandshake, Users, GraduationCap, AlertTriangle, QrCode, Smartphone,
  Volume2, VolumeX, ArrowRight, CheckCircle2, Siren, ShieldCheck, Clock3,
  ExternalLink, RefreshCw, MessageSquareWarning, LockKeyhole, ChevronRight
} from 'lucide-react';

const scams = [
  { title: 'UPI & QR Code Fraud', tag: 'PAYMENT FRAUD', icon: QrCode, desc: 'Scammers send a collect request or ask you to scan a QR code to “receive” money. A UPI PIN is used to authorise a payment, not to receive money.', signs: ['A caller asks you to enter your UPI PIN to receive a refund.', 'A QR code is sent with an urgent payment instruction.', 'You are asked to approve an unknown collect request.'], action: 'Decline the request. Never share your UPI PIN or approve a payment you did not initiate.' },
  { title: 'OTP & KYC Scams', tag: 'ACCOUNT TAKEOVER', icon: KeyRound, desc: 'Fraudsters pretend to be bank or service staff and ask for OTPs, card details or KYC updates to take control of accounts.', signs: ['A caller asks you to read out an OTP.', 'A message threatens immediate account blocking.', 'A link asks for card, password or banking details.'], action: 'Do not share OTPs or click the link. Contact your bank using the number on its official website or card.' },
  { title: 'Phishing & Fake Links', tag: 'IDENTITY THEFT', icon: Globe, desc: 'Fake websites and messages imitate trusted brands to steal passwords, personal information and payment details.', signs: ['Misspelled website address or unusual domain.', 'Unexpected prize, refund or account-warning message.', 'A link asks you to sign in or pay immediately.'], action: 'Open the official app or type the known website address yourself. Report and delete suspicious messages.' },
  { title: 'Job & Work-from-Home Scams', tag: 'STUDENT TARGETING', icon: GraduationCap, desc: 'Fake recruiters promise easy income, likes or reviews and later demand registration fees, deposits or task top-ups.', signs: ['You must pay to unlock a job or withdraw earnings.', 'Recruiter uses only Telegram or WhatsApp.', 'Unrealistic income for very simple tasks.'], action: 'Never pay to get a job. Verify the company through its official careers page.' },
  { title: 'Digital Arrest & Impersonation', tag: 'EXTORTION', icon: Siren, desc: 'Criminals impersonate police, CBI, customs or other officials on calls and video calls, threatening arrest to extort money.', signs: ['Threats of immediate arrest over a phone call.', 'Demand to transfer money for “verification”.', 'Instructions to stay on video call and tell nobody.'], action: 'End the call. Do not transfer money. Verify in person with the relevant official office.' },
  { title: 'Remote Access & Screen Sharing', tag: 'DEVICE CONTROL', icon: Smartphone, desc: 'Scammers ask victims to install remote-access or screen-sharing apps and then view messages or control the device.', signs: ['A caller asks you to install AnyDesk or a similar app.', 'You are asked to share a screen or accessibility permission.', 'Someone guides you through banking while watching your screen.'], action: 'Do not install apps at a stranger’s request. Disconnect and contact your bank if access was shared.' },
  { title: 'Electricity Bill & SIM Scams', tag: 'URGENT PAYMENT', icon: AlertTriangle, desc: 'Fake disconnection notices or SIM-blocking warnings pressure people to call a number or install an APK.', signs: ['A message says service will stop within minutes.', 'A personal mobile number is given for payment.', 'An APK file is sent as a bill or update.'], action: 'Verify bills in the official provider app. Never install APK files received through messages.' },
  { title: 'Investment & Trading Scams', tag: 'MONEY LOSS', icon: LockKeyhole, desc: 'Fraudulent groups promise guaranteed high returns, fake trading dashboards or insider tips to collect deposits.', signs: ['Guaranteed or unusually high returns.', 'Pressure to invest quickly or recruit friends.', 'Withdrawal requires another “tax” or fee.'], action: 'Do independent research and use regulated platforms. Never send money to personal accounts.' }
];

const alerts = [
  { label: 'ACTIVE SURGE', title: 'Electricity Bill Cutoff Threat SMS', desc: 'Victims receive SMS from personal 10-digit numbers claiming power will be cut at 9:30 PM unless a bill update APK is installed.', action: 'Never call numbers in SMS. Check pending bills only on the official BESCOM / electricity app.' },
  { label: 'EXTORTION ALERT', title: 'Digital Arrest by Fake Police/CBI', desc: 'Scammers video call elderly citizens in fake police uniforms, claiming illegal parcels were sent in their name and demanding fund deposits.', action: 'Disconnect the video call. Police never arrest citizens over WhatsApp video calls.' },
  { label: 'TARGETING STUDENTS', title: 'Work-from-Home YouTube Like Task Scam', desc: 'College students are lured with daily income of ₹3,000 for liking videos, followed by demands to deposit ₹5,000 in Telegram VIP schemes.', action: 'Legitimate employers never demand registration fees or task deposits.' }
];

const navItems = [
  ['Home', 'home', Shield], ['Scam Checker', 'checker', Search], ['Scam Directory', 'directory', KeyRound],
  ['Interactive Lessons', 'lessons', BookOpen], ['Safety Quiz', 'quiz', Award],
  ['Safety Rules', 'rules', HeartHandshake], ['Emergency SOS', 'emergency', PhoneCall], ['Project Team', 'team', Users]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [senior, setSenior] = useState(false);
  const [language, setLanguage] = useState('English');
  const [checkerText, setCheckerText] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answersDone, setAnswersDone] = useState(false);
  const [expandedScam, setExpandedScam] = useState(0);
  const [alertIndex, setAlertIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const quiz = [
    { q: 'Someone calls and asks you to share the OTP sent to your phone. What should you do?', options: ['Share it if they know your name', 'Never share it with anyone', 'Send a screenshot'], answer: 1, why: 'An OTP can authorise account access or a transaction. Keep it private.' },
    { q: 'A stranger sends a QR code and says scan it to receive money. What is safest?', options: ['Scan and enter UPI PIN', 'Decline and verify independently', 'Forward it to friends'], answer: 1, why: 'You do not need to enter a UPI PIN to receive money.' },
    { q: 'A recruiter asks you to pay a fee to unlock a work-from-home task. What is this?', options: ['A warning sign of a job scam', 'A normal hiring step', 'A guaranteed job'], answer: 0, why: 'Legitimate employers do not ask candidates to pay to receive a job.' },
    { q: 'A caller threatens “digital arrest” unless you transfer money. What should you do?', options: ['Transfer a small amount', 'Stay on the call', 'Disconnect and verify with authorities'], answer: 2, why: 'Do not transfer money under threats. Verify independently and report the incident.' }
  ];

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const analyzeMessage = () => {
    const text = checkerText.trim().toLowerCase();
    if (!text) { setCheckResult({ level: 'Please enter a message', detail: 'Paste the suspicious message text to check for common warning signs.' }); return; }
    const flags = ['otp','pin','urgent','blocked','suspended','click','verify','prize','winner','fee','deposit','arrest','police','kyc','refund','apk','qr','telegram','investment','guaranteed'];
    const found = flags.filter(word => text.includes(word));
    setCheckResult(found.length >= 3
      ? { level: 'Several warning signs detected', detail: `We found these words or themes: ${found.join(', ')}. Treat the message as suspicious. Do not click links, call numbers in the message, share OTPs or transfer money.` }
      : found.length
      ? { level: 'Some warning signs detected', detail: `Potential warning signs: ${found.join(', ')}. Verify through the organisation’s official app or website before taking action.` }
      : { level: 'No common keyword warning found', detail: 'This does not prove the message is safe. Check the sender, website address, context and any request for money or personal information.' });
  };

  const answerQuiz = (index) => {
    if (index === quiz[quizIndex].answer) setScore(s => s + 1);
    if (quizIndex === quiz.length - 1) setAnswersDone(true);
    else setQuizIndex(i => i + 1);
  };

  const speak = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  return <div className={senior ? 'app senior-mode' : 'app'}>
    <div className="ticker">
      <span><PhoneCall size={12}/> National Cybercrime Helpline: <b>1930 (Toll Free)</b></span>
      <i> | </i><span>Golden Hour: Report within 2 hours to freeze stolen funds</span>
      <div className="ticker-right">
        <button onClick={() => setSenior(v => !v)}>☀ {senior ? 'Standard Mode' : 'Senior Mode'}</button>
        <span>◎</span>
        <select value={language} onChange={e => setLanguage(e.target.value)} aria-label="Language">
          <option>English</option><option>ಕನ್ನಡ</option><option>हिन्दी</option>
        </select>
      </div>
    </div>

    <header className="header">
      <button className="brand" onClick={() => scrollTo('home')}><span className="brand-icon"><Shield size={22}/></span><span><b>CyberShield</b><small>Cyber Safety & Digital Fraud Awareness</small></span></button>
      <div className="header-actions">
        <button className="sos-small" onClick={() => scrollTo('emergency')}><PhoneCall size={13}/> 1930 SOS</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    {menuOpen && <nav className="mobile-menu">
      {navItems.map(([label,id,Icon]) => <button key={id} className={active === id ? 'selected' : ''} onClick={() => scrollTo(id)}><Icon size={16}/>{label}</button>)}
    </nav>}

    <main>
      <section id="home" className="hero">
        <div className="hero-grid"></div>
        <div className="hero-content">
          <span className="eyebrow"><Shield size={12}/> CSE Mini Project • Digital India Cyber Safety</span>
          <h1>Protect Yourself from Digital Fraud & Cyber Scams</h1>
          <p>A dedicated initiative empowering college students and senior citizens with practical knowledge to detect fake messages, secure UPI, and respond swiftly.</p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => scrollTo('checker')}><Search size={15}/> Check a Suspicious Message</button>
            <button className="btn muted" onClick={() => scrollTo('directory')}><KeyRound size={15}/> Explore 8 Scam Types</button>
            <button className="btn green" onClick={() => scrollTo('quiz')}><Award size={15}/> Take Cyber Safety Quiz</button>
          </div>
          <button className="sound-btn" onClick={() => { setSoundOn(v => !v); if (!soundOn) speak('Protect yourself from digital fraud and cyber scams. Never share your OTP or UPI PIN.'); else window.speechSynthesis?.cancel(); }} aria-label="Read page aloud">{soundOn ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button>
          <div className="hero-bottom"><span><span className="pulse"><PhoneCall size={13}/></span> Emergency Helpline: Dial 1930 for immediate cyber fraud reporting</span><button onClick={() => scrollTo('emergency')}>Open Golden Hour Emergency Action Plan <ArrowRight size={13}/></button></div>
        </div>
      </section>

      <section className="daily-alert panel">
        <div className="daily-top"><span className="daily-label">Daily Scam Alert</span><span className="date-label">2026-12-02</span><span className="date-label">• Digital Awareness • India</span></div>
        <div className="daily-heading"><span className="critical">◎ Critical Threat</span><h2>Urgent Fake Customs Parcel Seizure Extortion Scam</h2></div>
        <div className="daily-actions"><button onClick={() => speak('Scammers impersonate customs or police officials claiming an illegal parcel has been intercepted. They threaten arrest and demand money. Do not transfer funds. Verify in person.')}> <Volume2 size={13}/> Listen Alert</button><button onClick={() => setAlertIndex(i => (i + 1) % 3)}><RefreshCw size={13}/> Refresh</button></div>
        <p className="daily-desc">Scammers impersonate customs or police officials claiming an illegal parcel addressed to you has been intercepted containing narcotics or contraband. They then threaten you with immediate arrest and demand a transfer of funds under the guise of an investigation or security deposit.</p>
        <div className="lure"><b>EXAMPLE SCAMMER LURE</b><p>“This is a call from the Cyber Crime Department. A package registered in your name containing illegal items has been seized, and an arrest warrant is being processed against you unless you cooperate immediately.”</p></div>
        <div className="daily-columns"><div><h4 className="warn"><AlertTriangle size={14}/> Warning Signs to Watch For</h4><ol><li>Threats of immediate arrest or legal action via telephone calls.</li><li>Requests to move money into a ‘safe’ or ‘government’ bank account.</li><li>Insistence on maintaining total secrecy and refusing to let you contact family or friends.</li></ol></div><div><h4 className="safe"><CheckCircle2 size={14}/> How to Stay Protected</h4><ul><li>Hang up immediately if an official calls to demand money or threatens arrest over the phone.</li><li>Verify any claims by visiting the official local police station or customs office in person.</li><li>Never share personal bank details or transfer funds to unknown accounts under pressure.</li></ul></div></div>
        <div className="daily-footer"><span>Powered by CyberShield • Educational Threat Briefing</span><button onClick={() => scrollTo('emergency')}><PhoneCall size={13}/> 1930 SOS Guide</button><button className="primary mini" onClick={() => scrollTo('checker')}><Search size={13}/> Check a Suspicious Message <ArrowRight size={12}/></button></div>
      </section>

      <section className="audience-grid">
        <article className="audience-card student">
          <div className="audience-icon"><GraduationCap/></div><span className="audience-tag">FOR COLLEGE STUDENTS</span>
          <h2>Student Cyber Defense Hub</h2>
          <p>Targeted by part-time job lures, fake scholarship portals, Telegram task scams, and hostel Wi-Fi risks.</p>
          <ul><li>Fake YouTube like & rating jobs (Prepaid task extortion)</li><li>Online exam registration and scholarship fee traps</li><li>Instagram duplicate accounts asking friends for money</li></ul>
          <button onClick={() => scrollTo('lessons')}>Start Student Lessons <ArrowRight size={13}/></button>
        </article>
        <article className="audience-card senior">
          <div className="audience-icon"><Users/></div><span className="audience-tag">FOR SENIOR CITIZENS</span>
          <h2>Senior Citizen Protection Zone</h2>
          <p>Targeted by electricity cutoff panic, pension KYC calls, AnyDesk screen-sharing tricks, and digital arrest threats.</p>
          <ul><li>Electricity disconnection & bill update SMS traps</li><li>Fake bank managers demanding OTPs for pension & KYC</li><li>AnyDesk & TeamViewer remote screen-sharing requests</li></ul>
          <button onClick={() => {setSenior(true); scrollTo('lessons')}}>Explore Senior Safe Practices <ArrowRight size={13}/></button>
        </article>
      </section>

      <section className="panel alerts-panel">
        <div className="section-heading"><div><h2><AlertTriangle size={17}/> Active Scam Alerts & Modus Operandi</h2><p>Common fraud patterns and practical actions to stay protected.</p></div><button onClick={() => scrollTo('checker')}>Check a Suspicious Message <ArrowRight size={13}/></button></div>
        <div className="alert-grid">{alerts.map((a,i) => <article className="alert-card" key={a.title}><span className="alert-tag">{a.label}</span><AlertTriangle className="alert-mark" size={15}/><h3>{a.title}</h3><p>{a.desc}</p><div className="action-note"><b>Action:</b> {a.action}</div></article>)}</div>
      </section>

      <section className="quick-rules" id="rules">
        {[
          [KeyRound,'1. Never Share OTP','Banks never ask for OTPs over phone or chat.'],
          [QrCode,'2. QR Codes Only Pay','Never scan or enter PIN to receive money.'],
          [Smartphone,'3. No Screen Sharing','Never install AnyDesk on call from a stranger.'],
          [PhoneCall,'4. Dial 1930 Helpline','Report within 2 hours to freeze stolen money.']
        ].map(([Icon,title,desc]) => <article className="quick-card" key={title}><span><Icon size={19}/></span><h3>{title}</h3><p>{desc}</p></article>)}
      </section>

      <section id="checker" className="panel feature-panel">
        <div className="section-heading"><div><span className="section-kicker">INTERACTIVE TOOL</span><h2><Search size={19}/> Suspicious Message Checker</h2><p>Check a message for common scam warning signs. Your text stays in this browser.</p></div></div>
        <label className="field-label" htmlFor="message">Paste suspicious SMS, WhatsApp or email text</label>
        <textarea id="message" value={checkerText} onChange={e => {setCheckerText(e.target.value); setCheckResult(null)}} placeholder="Example: Your bank account will be blocked today. Click this link and share OTP to complete KYC..." />
        <div className="form-row"><small>Do not paste real OTPs, passwords, UPI PINs or bank details.</small><button className="btn primary" onClick={analyzeMessage}><Search size={15}/> Analyze Message</button></div>
        {checkResult && <div className="result-box"><b>{checkResult.level}</b><p>{checkResult.detail}</p><small>Educational screening only — this tool cannot confirm whether a message is genuine or fraudulent.</small></div>}
      </section>

      <section id="directory" className="panel feature-panel">
        <div className="section-heading"><div><span className="section-kicker">LEARN TO RECOGNISE FRAUD</span><h2><KeyRound size={19}/> Scam Directory</h2><p>Explore eight common digital fraud patterns, warning signs and prevention steps.</p></div></div>
        <div className="scam-grid">{scams.map((scam,i) => {const Icon=scam.icon; return <button className={`scam-card ${expandedScam===i?'expanded':''}`} key={scam.title} onClick={() => setExpandedScam(expandedScam===i?-1:i)}><span className="scam-icon"><Icon size={19}/></span><span className="scam-tag">{scam.tag}</span><h3>{scam.title}</h3><p>{scam.desc}</p>{expandedScam===i && <div className="scam-details"><b>Warning signs</b><ul>{scam.signs.map(x=><li key={x}>{x}</li>)}</ul><b>What to do</b><p>{scam.action}</p></div>}<span className="learn-more">{expandedScam===i?'Show less':'Learn warning signs'} <ChevronRight size={14}/></span></button>})}</div>
      </section>

      <section id="lessons" className="panel feature-panel">
        <div className="section-heading"><div><span className="section-kicker">PRACTICAL LEARNING</span><h2><BookOpen size={19}/> Interactive Lessons</h2><p>Short, practical lessons for students and senior citizens.</p></div></div>
        <div className="lesson-grid">
          <article className="lesson-card"><span className="lesson-number">01</span><h3>Secure your UPI payments</h3><p>Understand collect requests, QR codes, UPI PINs and safe payment habits.</p><button onClick={() => speak('To receive money through UPI, you do not need to enter your UPI PIN. Never approve unknown collect requests. Check the recipient name and amount before paying.')}>Listen to lesson <Volume2 size={14}/></button></article>
          <article className="lesson-card"><span className="lesson-number">02</span><h3>Spot phishing messages</h3><p>Check sender details, suspicious links, spelling and high-pressure language.</p><button onClick={() => speak('Do not click unexpected links. Check the full website address. Open your bank or service app directly instead of using links in messages.')}>Listen to lesson <Volume2 size={14}/></button></article>
          <article className="lesson-card"><span className="lesson-number">03</span><h3>Protect older family members</h3><p>Practice safe responses to fake officials, KYC calls and remote-access requests.</p><button onClick={() => speak('Real officials will not demand money through a video call or ask you to move money to a safe account. End suspicious calls and verify independently.')}>Listen to lesson <Volume2 size={14}/></button></article>
        </div>
      </section>

      <section id="quiz" className="panel feature-panel">
        <div className="section-heading"><div><span className="section-kicker">TEST YOUR KNOWLEDGE</span><h2><Award size={19}/> Cyber Safety Quiz</h2><p>Answer four quick questions and see how well you can identify common scams.</p></div></div>
        {!quizStarted ? <div className="quiz-start"><div className="quiz-medal"><Award size={30}/></div><h3>Ready to test your cyber safety knowledge?</h3><p>4 questions • Instant feedback through your final score</p><button className="btn primary" onClick={() => {setQuizStarted(true);setQuizIndex(0);setScore(0);setAnswersDone(false)}}>Start Quiz <ArrowRight size={15}/></button></div> : answersDone ? <div className="quiz-result"><div className="quiz-medal"><Award size={30}/></div><h3>You scored {score} out of {quiz.length}</h3><p>{score===4?'Excellent! You know the key cyber safety basics.':'Good effort! Review the lessons and try again to strengthen your awareness.'}</p><button className="btn primary" onClick={() => {setQuizStarted(false);setAnswersDone(false)}}>Try Again</button></div> : <div className="quiz-box"><div className="quiz-progress">QUESTION {quizIndex+1} OF {quiz.length}<span>{Math.round((quizIndex/quiz.length)*100)}% complete</span></div><div className="progress-track"><span style={{width:`${(quizIndex/quiz.length)*100}%`}}/></div><h3>{quiz[quizIndex].q}</h3><div className="quiz-options">{quiz[quizIndex].options.map((o,i)=><button key={o} onClick={() => answerQuiz(i)}>{String.fromCharCode(65+i)}. {o}</button>)}</div></div>}
      </section>

      <section id="emergency" className="emergency-panel">
        <div className="emergency-icon"><Siren size={25}/></div><div className="emergency-copy"><span className="section-kicker">ACT IMMEDIATELY • INDIA</span><h2>Become a victim of cyber financial fraud?</h2><p>Time matters. Contact the national cybercrime helpline immediately and inform your bank to block unauthorised transactions.</p></div>
        <div className="emergency-actions"><a className="call-button" href="tel:1930"><PhoneCall size={16}/> Call 1930</a><a className="portal-button" href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">Report Online <ExternalLink size={13}/></a></div>
        <div className="emergency-steps"><div><b>1</b><span>Call 1930 immediately</span></div><div><b>2</b><span>Inform your bank and block access</span></div><div><b>3</b><span>Save transaction IDs, messages and screenshots</span></div><div><b>4</b><span>Submit a complaint on the official portal</span></div></div>
        <small>CyberShield is an educational project, not an emergency response service. For immediate reporting use the official helpline and portal.</small>
      </section>

      <section id="team" className="panel team-panel">
        <div className="section-heading"><div><span className="section-kicker">ABOUT THIS INITIATIVE</span><h2><Users size={19}/> CSE Mini Project Team</h2><p>Cyber awareness for students, senior citizens and the wider community.</p></div></div>
        <div className="team-grid">{['Revanth B R','Veeresh Kumar','Raghuvardhan','Vinay S'].map((name,i)=><article className="team-member" key={name}><div>{name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><h3>{name}</h3><p>Project Team Member</p></article>)}</div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main"><div className="footer-brand"><div className="footer-logo"><Shield size={18}/> <b>CyberShield</b></div><p>Cyber Safety and Digital Fraud Awareness Application. Empowering students, senior citizens, and general consumers with practical cyber protection tools.</p><a href="tel:1930" className="footer-hotline"><PhoneCall size={12}/> Helpline: 1930</a></div>
        <div><h4>OFFICIAL CYBER PORTALS</h4><a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">National Cyber Crime Portal ↗</a><a href="https://www.cert-in.org.in/" target="_blank" rel="noreferrer">CERT-In Security Advisories ↗</a><a href="https://www.rbi.org.in/" target="_blank" rel="noreferrer">Reserve Bank of India ↗</a></div>
        <div><h4>QUICK FEATURES</h4><button onClick={() => scrollTo('checker')}>Scam Checker (Message & Link Check)</button><button onClick={() => scrollTo('directory')}>8 Common Scams Directory</button><button onClick={() => scrollTo('quiz')}>UPI & OTP Trap Simulator</button><button onClick={() => scrollTo('emergency')}>Emergency Golden Hour Action Plan</button></div>
        <div><h4><Shield size={12}/> CSE MINI PROJECT TEAM</h4><p>Department of Computer Science & Engineering</p><p>Revanth B R<br/>Veeresh Kumar<br/>Raghuvardhan<br/>Vinay S</p><button onClick={() => scrollTo('team')}>View Full Team Profiles →</button></div>
      </div>
      <div className="footer-bottom"><span>© 2026 CyberShield. Educational Community Project.</span><span>Built with 💛 for students & senior citizens across India.</span></div>
    </footer>
  </div>;
}

export default App;