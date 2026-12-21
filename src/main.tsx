import { StrictMode, useRef, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { usePageMotion } from './usePageMotion';
import {
  ArrowDown, ArrowUp, ArrowUpRight, Blocks, CodeXml, Database, LayoutTemplate,
  ListChecks, Mail, Menu, MessagesSquare, MonitorCog, Rocket, Send, Server,
  Terminal, Workflow, X, type LucideIcon,
} from 'lucide-react';
import './styles.css';
import './icons.css';
import './motion.css';

const contactEmail = 'devnord.consultoria@gmail.com';

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Dev Nord, início">
    <img src={import.meta.env.BASE_URL + "logo.png"} alt="Dev Nord" />
  </a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />} Menu</button>
      <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Navegação principal" onClick={() => setMenuOpen(false)}>
        <a href="#servicos">Serviços</a>
        <a href="#tecnologias">Tecnologias</a>
        <a href="#abordagem">Como trabalho</a>
        <a className="nav-contact" href="#contato">Fale comigo <ArrowUpRight aria-hidden="true" /></a>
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
          <a className="button primary" href="#contato">Conversar sobre um projeto <ArrowUpRight aria-hidden="true" /></a>
          <a className="button secondary" href="#servicos">Explorar serviços <ArrowDown aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-art">
        <img src={import.meta.env.BASE_URL + "architecture.svg"} width="620" height="470" alt="Ilustração de camadas de aplicações conectadas por fluxos de dados" />
        <svg className="data-flow" viewBox="0 0 620 470" aria-hidden="true">
          <path pathLength="100" stroke="#ffbf61" d="M126 132 310 224 494 132" />
          <path pathLength="100" stroke="#53ffe0" d="M494 208 310 300 126 208" />
          <path pathLength="100" stroke="#63d9ff" d="M126 282 310 374 494 282" />
        </svg>
      </div>
    </div>
    <div className="hero-foot"><span>DEV NORD</span><span>DESENVOLVIMENTO · CRM · INTEGRAÇÕES</span></div>
  </section>;
}

const services: { title: string; color: string; icon: LucideIcon; description: string; example: string; items: string[] }[] = [
  {
    title: 'Desenvolvimento Full Stack', color: 'blue',
    icon: CodeXml,
    example: 'Criar um portal onde clientes abrem chamados, enviam arquivos e acompanham cada etapa do atendimento.',
    description: 'Aplicações web sob medida, com interfaces responsivas, APIs e bancos de dados.',
    items: ['Portais e sistemas internos', 'APIs REST e serviços backend', 'Interfaces com Angular ou React']
  },
  {
    title: 'Microsoft Dynamics 365', color: 'orange',
    icon: Blocks,
    example: 'Configurar o CRM para distribuir oportunidades entre vendedores e avisar quando for hora de retomar o contato.',
    description: 'Personalização de soluções de CRM e conexão com processos de gestão empresarial.',
    items: ['Customizações no Dynamics 365 CRM', 'Integração com Business Central', 'Automação com Power Platform']
  },
  {
    title: 'Integrações e automações', color: 'teal',
    icon: Workflow,
    example: 'Conectar a loja virtual ao sistema de gestão para registrar pedidos e atualizar o estoque a cada venda.',
    description: 'Conexão de aplicações e dados para reduzir tarefas manuais e manter informações sincronizadas.',
    items: ['Integração entre sistemas e APIs', 'Mensageria e serviços distribuídos', 'Automação de fluxos de dados']
  }
];

function Services() {
  return <section id="servicos" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">O QUE OFEREÇO</div><h2>Serviços de software</h2><p>Da interface à integração entre sistemas, soluções para necessidades reais do seu negócio.</p></div>
    <div className="service-grid">{services.map(service => <article className="service-card" key={service.title}>
      <div className={'service-icon ' + service.color} aria-hidden="true"><service.icon size={30} /></div>
      <h3>{service.title}</h3><p>{service.description}</p>
      <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="project-example">
        <h4>Exemplo de projeto</h4>
        <p>{service.example}</p>
      </div>
    </article>)}</div>
  </div></section>;
}

const technologies = [
  [Server, 'Backend', 'C# · .NET · ASP.NET Core · Entity Framework'],
  [LayoutTemplate, 'Frontend', 'Angular · React · TypeScript · JavaScript'],
  [MonitorCog, 'CRM e integração', 'Dynamics 365 · Business Central · Azure Service Bus · RabbitMQ'],
  [Database, 'Dados e entrega', 'SQL Server · PostgreSQL · Oracle · Docker · Azure DevOps']
] as const;

function Technologies() {
  return <section id="tecnologias" className="section tech"><div className="container tech-layout">
    <div><div className="kicker">TECNOLOGIAS</div><h2>Ferramentas para cada camada.</h2><p>Uma combinação de tecnologias para construir, conectar e manter aplicações corporativas.</p></div>
    <div className="tech-list">{technologies.map(([Icon, title, description]) => <div key={title}><h3><Icon aria-hidden="true" />{title}</h3><p>{description}</p></div>)}</div>
  </div></section>;
}

const steps = [
  [MessagesSquare, 'Entendimento', 'Conversamos sobre o desafio, os usuários e os sistemas envolvidos.'],
  [ListChecks, 'Planejamento', 'Definimos o escopo, as prioridades e a solução técnica.'],
  [Terminal, 'Desenvolvimento', 'Implemento e valido as entregas de forma incremental.'],
  [Rocket, 'Entrega', 'Organizo a disponibilização e as orientações para continuidade.']
] as const;

function Approach() {
  return <section id="abordagem" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">COMO TRABALHO</div><h2>Um caminho claro para o projeto.</h2></div>
    <div className="steps">{steps.map(([Icon, title, description], index) => <article key={title}>
      <span><Icon aria-hidden="true" />{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p>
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
      <button className="button primary" type="submit">Preparar e-mail <Send aria-hidden="true" /></button>
      <p id="form-status" role="status">{status}</p>
      <a className="email-link" href={'mailto:' + contactEmail}><Mail aria-hidden="true" />{contactEmail}</a>
    </form>
  </div></section>;
}

function App() {
  const main = useRef<HTMLElement>(null);
  usePageMotion(main);
  return <><Header /><main ref={main}>
    <div className="intro" aria-hidden="true">
      <div className="intro-mark" />
      <div className="intro-track"><div /></div>
    </div>
    <Hero /><Services /><Technologies /><Approach /><Contact />
  </main>
    <footer><div className="container footer-inner">
      <Brand />
      <span>© {new Date().getFullYear()} Dev Nord. Todos os direitos reservados.</span>
      <a href="#inicio">Voltar ao início <ArrowUp aria-hidden="true" /></a>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
