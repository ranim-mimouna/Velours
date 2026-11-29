import {Link} from 'react-router-dom'; import {ArrowRight,Camera,Scissors,Store,ShieldCheck,Sparkles,MapPin,Star,Check,ChevronDown} from 'lucide-react';
const cards=[{n:'01',icon:<Camera/>,t:'Montrez ce que vous aimez',p:'Importez une capture Pinterest, Instagram ou une photo de votre inspiration.'},{n:'02',icon:<Store/>,t:'Recevez de vraies propositions',p:'Les boutiques répondent avec la pièce exacte ou une alternative proche.'},{n:'03',icon:<Scissors/>,t:'Ou faites-la créer',p:'Les couturiers peuvent proposer une confection sur mesure, avec prix et délai clairs.'}];
export default function Landing(){return <div className="landing"><header className="landing-nav"><Link className="brand brand-light" to="/">
  <img
    src="/velours-logo.png"
    alt="Velours"
    className="brand-logo"
  />
  <span>VELOURS</span>
</Link>
<nav><a href="#concept">Le concept</a><a href="#confiance">Confiance</a><a href="#pros">Professionnels</a></nav><div className="nav-actions"><Link className="link-btn" to="/connexion">Se connecter</Link><Link className="btn btn-cream" to="/inscription">Commencer</Link></div></header><section className="hero"><div className="hero-noise"/><div className="hero-copy"><span className="eyebrow">LA MODE, À L’ENVERS.</span><h1>Vous l’avez vue.<br/><em>Velours la rapproche.</em></h1><p>Une photo suffit. Dites ce que vous cherchez et recevez des propositions de boutiques et de créateurs qui peuvent la trouver, l’approcher ou la confectionner.</p><div className="hero-actions"><Link className="btn btn-cream btn-large" to="/inscription">Publier une inspiration <ArrowRight/></Link><a className="text-link" href="#concept">Découvrir Velours <ChevronDown/></a></div><div className="hero-trust"><span><ShieldCheck/> Professionnels évalués</span><span><Sparkles/> Demandes gratuites</span><span><MapPin/> Partout en Tunisie</span></div></div><div className="hero-art"><div className="fashion-frame frame-a"><div className="dress-art dress-one"><span/></div><small>votre inspiration</small></div><div className="offer-float"><span className="tiny">ATELIER · MONASTIR</span><strong>Je peux la créer.</strong><div><b>210 DT</b><span>8 jours</span></div></div><div className="fashion-frame frame-b"><div className="dress-art dress-two"><span/></div><small>une proposition</small></div><div className="stitch-line"/></div></section>
<section className="marquee">
  <div className="marquee-track">

    <div className="marquee-group">
      <span>
        VU EN LIGNE <b> ✦ </b> TROUVÉ ICI <b> ✦ </b> PENSÉ POUR VOUS <b> ✦ </b> CRÉÉ PRÈS DE CHEZ VOUS <b> ✦ </b>
      </span>
      <span>
        VU EN LIGNE <b> ✦ </b> TROUVÉ ICI <b> ✦ </b> PENSÉ POUR VOUS <b> ✦ </b> CRÉÉ PRÈS DE CHEZ VOUS <b> ✦ </b>
      </span>
    </div>

    <div className="marquee-group" aria-hidden="true">
      <span>
        VU EN LIGNE <b> ✦ </b> TROUVÉ ICI <b> ✦ </b> PENSÉ POUR VOUS <b> ✦ </b> CRÉÉ PRÈS DE CHEZ VOUS <b> ✦ </b>
      </span>
      <span>
        VU EN LIGNE <b> ✦ </b> TROUVÉ ICI <b> ✦ </b> PENSÉ POUR VOUS <b> ✦ </b> CRÉÉ PRÈS DE CHEZ VOUS <b> ✦ </b>
      </span>
    </div>

  </div>
</section><section id="concept" className="section concept"><div className="section-head"><span>COMMENT ÇA MARCHE</span><h2>Une recherche qui commence par <em>vous</em>, pas par un catalogue.</h2></div><div className="steps">{cards.map(c=><article key={c.n} className="step-card"><span className="step-num">{c.n}</span><div className="step-icon">{c.icon}</div><h3>{c.t}</h3><p>{c.p}</p></article>)}</div></section><section className="split-showcase"><div className="showcase-visual"><div className="phone-mock"><div className="phone-top">VELOURS <span>•••</span></div><div className="mock-photo"><div className="dress-art dress-three"><span/></div></div><span className="pill">Robe · M · Sousse</span><h4>Je cherche cette silhouette</h4><p>Budget 160–240 DT</p><div className="mock-offer"><b>Maison Nacre</b><span>J’ai quelque chose de similaire</span><strong>189 DT</strong></div><div className="mock-offer"><b>Atelier M</b><span>Je peux la créer</span><strong>220 DT</strong></div></div></div><div className="showcase-copy"><span className="eyebrow dark">UN SEUL BESOIN, PLUSIEURS CHEMINS</span><h2>En stock, similaire<br/>ou <em>sur mesure.</em></h2><p>Velours ne vous enferme pas dans un catalogue. Les professionnels répondent à votre demande avec une offre structurée : photo, prix, délai, livraison, essayage et dépôt.</p><div className="checks"><span><Check/> Comparez avant de choisir</span><span><Check/> Aucun travail avant confirmation du dépôt</span><span><Check/> Votre argent reste entre vous et le professionnel en V1</span></div></div></section><section id="confiance" className="section trust-section"><div className="trust-title"><span>LA CONFIANCE N’EST PAS DÉCORATIVE</span><h2>Le portfolio montre le style.<br/><em>Les avis montrent la réalité.</em></h2></div><div className="review-stage"><div className="review-card big"><div className="stars">★★★★★</div><p>“J’avais envoyé une capture d’une robe très simple. Le résultat était encore plus beau et exactement dans mon budget.”</p><div><span className="review-avatar">L</span><div><strong>Lina B.</strong><small>Commande vérifiée</small></div></div></div><div className="metric-card"><strong>4,9</strong><div className="stars">★★★★★</div><span>Qualité</span><i style={{'--w':'96%'}}/><span>Fidélité à l’inspiration</span><i style={{'--w':'92%'}}/><span>Communication</span><i style={{'--w':'98%'}}/></div><div className="review-card small"><span className="verified"><ShieldCheck/> Avis vérifié</span><p>Les vendeurs ne peuvent pas supprimer les avis. Ils peuvent répondre ou signaler avec un motif.</p></div></div></section><section id="pros" className="pro-section"><div><span className="eyebrow">POUR LES BOUTIQUES & CRÉATEURS</span><h2>Arrêtez d’attendre qu’une cliente tombe sur votre publication.</h2><p>Répondez directement aux personnes qui cherchent déjà ce que vous vendez ou savez créer.</p><Link className="btn btn-cream btn-large" to="/inscription">Devenir professionnel <ArrowRight/></Link></div><div className="pro-feed"><span className="feed-label">NOUVELLES DEMANDES POUR VOUS</span>{['Robe satin — Sousse','Ensemble beige — Tunis','Caftan moderne — Monastir'].map((x,i)=><div className="feed-row" key={x}><span className="feed-thumb">{i+1}</span><div><strong>{x}</strong><small>{['Budget 180–250 DT','Budget 120–190 DT','Budget 250–380 DT'][i]}</small></div><button>Répondre</button></div>)}</div></section><section className="final-cta"><span>UNE IMAGE. UNE INTENTION. UNE RÉPONSE.</span><h2>La prochaine pièce que vous cherchez<br/>commence peut-être par une capture d’écran.</h2><Link className="btn btn-dark btn-large" to="/inscription">Créer mon compte <ArrowRight/></Link></section><footer><Link className="brand" to="/">
    <img
      src="/velours-logo.png"
      alt="Velours"
      className="brand-logo"
    />
    <span>VELOURS</span>
  </Link><p>La mode que vous cherchez, trouvée ou créée.</p><span>© 2026 Velours</span></footer></div>}
