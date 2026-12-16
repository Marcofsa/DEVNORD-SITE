import { StrictMode, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const contactEmail = 'devnord.consultoria@gmail.com';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <a className="brand" href="#inicio" aria-label="Dev Nord, início"><img src={import.meta.env.BASE_URL + "logo.png"} alt="Dev Nord" /></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
      <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Navegação principal" onClick={() => setMenuOpen(false)}>
        <a href="#servicos">Serviços</a>
        <a href="#tecnologias">Tecnologias</a>
        <a href="#abordagem">Como trabalho</a>
        <a className="nav-contact" href="#contato">Fale comigo <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>;
}

function Hero() {
  return <section id="inicio" className="hero">
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="signal"></span> CONSULTORIA DE SOFTWARE</div>
        <h1>Software que conecta <span>negócios e tecnologia.</span></h1>
        <p>Desenvolvimento Full Stack, soluções com Dynamics 365 e integrações para transformar processos em sistemas eficientes.</p>
        <div className="hero-actions">
          <a className="button primary" href="#contato">Conversar sobre um projeto <span aria-hidden="true">↗</span></a>
          <a className="button secondary" href="#servicos">Explorar serviços <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-art"><img src={import.meta.env.BASE_URL + "architecture.svg"} alt="Ilustração de camadas de aplicações conectadas por fluxos de dados" /></div>
    </div>
    <div className="hero-foot"><span>DEV NORD</span><span>DESENVOLVIMENTO · CRM · INTEGRAÇÕES</span></div>
  </section>;
}

const services: { title: string; color: string; icon: ReactNode; description: string; items: string[] }[] = [
  {
    title: 'Desenvolvimento Full Stack', color: 'blue',
    icon: <path d="m11 8-8 8 8 8m10-16 8 8-8 8m-3-19-4 22" />,
    description: 'Aplicações web sob medida, com interfaces responsivas, APIs e bancos de dados.',
    items: ['Portais e sistemas internos', 'APIs REST e serviços backend', 'Interfaces com Angular ou React']
  },
  {
    title: 'Microsoft Dynamics 365', color: 'orange',
    icon: <path d="m16 3 12 7v13l-12 7-12-7V10zM4 10l12 7 12-7M16 17v13" />,
    description: 'Personalização de soluções de CRM e conexão com processos de gestão empresarial.',
    items: ['Customizações no Dynamics 365 CRM', 'Integração com Business Central', 'Automação com Power Platform']
  },
  {
    title: 'Integrações e automações', color: 'teal',
    icon: <><rect x="3" y="11" width="9" height="10" rx="2" /><rect x="20" y="11" width="9" height="10" rx="2" /><path d="M12 16h8M8 11V6h16v5M8 21v5h16v-5" /></>,
    description: 'Conexão de aplicações e dados para reduzir tarefas manuais e manter informações sincronizadas.',
    items: ['Integração entre sistemas e APIs', 'Mensageria e serviços distribuídos', 'Automação de fluxos de dados']
  }
];

function Services() {
  return <section id="servicos" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">O QUE OFEREÇO</div><h2>Serviços de software</h2><p>Da interface à integração entre sistemas, soluções para necessidades reais do seu negócio.</p></div>
    <div className="service-grid">{services.map(service => <article className="service-card" key={service.title}>
      <div className={'service-icon ' + service.color} aria-hidden="true"><svg viewBox="0 0 32 32">{service.icon}</svg></div>
      <h3>{service.title}</h3><p>{service.description}</p>
      <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
    </article>)}</div>
  </div></section>;
}

const technologies = [
  ['Backend', 'C# · .NET · ASP.NET Core · Entity Framework'],
  ['Frontend', 'Angular · React · TypeScript · JavaScript'],
  ['CRM e integração', 'Dynamics 365 · Business Central · Azure Service Bus · RabbitMQ'],
  ['Dados e entrega', 'SQL Server · PostgreSQL · Oracle · Docker · Azure DevOps']
];

function Technologies() {
  return <section id="tecnologias" className="section tech"><div className="container tech-layout">
    <div><div className="kicker">TECNOLOGIAS</div><h2>Ferramentas para cada camada.</h2><p>Uma combinação de tecnologias para construir, conectar e manter aplicações corporativas.</p></div>
    <div className="tech-list">{technologies.map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>
  </div></section>;
}

const steps = [
  ['Entendimento', 'Conversamos sobre o desafio, os usuários e os sistemas envolvidos.'],
  ['Planejamento', 'Definimos o escopo, as prioridades e a solução técnica.'],
  ['Desenvolvimento', 'Implemento e valido as entregas de forma incremental.'],
  ['Entrega', 'Organizo a disponibilização e as orientações para continuidade.']
];

function Approach() {
  return <section id="abordagem" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">COMO TRABALHO</div><h2>Um caminho claro para o projeto.</h2></div>
    <div className="steps">{steps.map(([title, description], index) => <article key={title}>
      <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p>
    </article>)}</div>
  </div></section>;
}

function Contact() {
  const [status, setStatus] = useState('');
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = String(data.get('service'));
    const subject = 'Projeto Dev Nord — ' + service;
    const body = 'Olá, Dev Nord!\n\nMeu nome é ' + data.get('name') + '.\nÁrea de interesse: ' + service + '\n\n' + data.get('message');
    window.location.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('Se o aplicativo de e-mail não abrir, use o endereço abaixo.');
  }
  return <section id="contato" className="contact"><div className="container contact-layout">
    <div><div className="kicker">CONTATO</div><h2>Vamos conversar sobre seu projeto?</h2><p>Conte o que você precisa e abra uma mensagem no seu aplicativo de e-mail.</p></div>
    <form id="contact-form" onSubmit={prepareEmail}>
      <label htmlFor="name">Seu nome</label><input id="name" name="name" autoComplete="name" required placeholder="Como posso chamar você?" />
      <label htmlFor="service">Área de interesse</label><select id="service" name="service">
        <option>Desenvolvimento Full Stack</option><option>Microsoft Dynamics 365</option><option>Integrações e automações</option><option>Outro projeto</option>
      </select>
      <label htmlFor="message">Sobre o projeto</label><textarea id="message" name="message" rows={3} required placeholder="Descreva brevemente sua necessidade" />
      <button className="button primary" type="submit">Preparar e-mail <span aria-hidden="true">↗</span></button>
      <p id="form-status" role="status">{status}</p>
      <a className="email-link" href={'mailto:' + contactEmail}>{contactEmail}</a>
    </form>
  </div></section>;
}

function App() {
  return <><Header /><main><Hero /><Services /><Technologies /><Approach /><Contact /></main>
    <footer><div className="container footer-inner"><a href="#inicio">Dev Nord</a><span>© {new Date().getFullYear()} Dev Nord. Todos os direitos reservados.</span><a href="#inicio">Voltar ao início ↑</a></div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
