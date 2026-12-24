import { StrictMode, useRef, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { usePageMotion } from './usePageMotion';
import {
  ArrowDownRegular, ArrowUpRegular, ArrowUpRightRegular, ArrowSyncCircleRegular,
  BriefcaseRegular, BuildingPeopleRegular, ChatMultipleRegular,
  CodeRegular, DatabaseArrowRightRegular, DatabaseRegular, DesktopSyncRegular, DismissRegular,
  FlowRegular, MailMultipleRegular, NavigationRegular, PeopleSettingsRegular, PlugConnectedRegular,
  RocketRegular, SendRegular, ServerRegular, TaskListSquareLtrRegular, WindowAppsRegular,
  WindowConsoleRegular, WindowDevToolsRegular, type FluentIcon,
} from '@fluentui/react-icons';
import './styles.css';
import './icons.css';
import './motion.css';
import { Products } from './Products';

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
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <DismissRegular aria-hidden="true" /> : <NavigationRegular aria-hidden="true" />} Menu</button>
      <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Navegação principal" onClick={() => setMenuOpen(false)}>
        <a href="#servicos">Serviços</a>
        <a href="#produtos">Produtos</a>
        <a href="#tecnologias">Tecnologias</a>
        <a href="#abordagem">Como trabalho</a>
        <a className="nav-contact" href="#contato">Fale comigo <ArrowUpRightRegular aria-hidden="true" /></a>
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
          <a className="button primary" href="#contato">Conversar sobre um projeto <ArrowUpRightRegular aria-hidden="true" /></a>
          <a className="button secondary" href="#servicos">Explorar serviços <ArrowDownRegular aria-hidden="true" /></a>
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

type ServiceItem = { label: string; icon: FluentIcon };

const services: { title: string; color: string; icon: FluentIcon; description: string; example: string; items: ServiceItem[] }[] = [
  {
    title: 'Desenvolvimento Full Stack', color: 'blue',
    icon: CodeRegular,
    example: 'Criar um portal onde clientes abrem chamados, enviam arquivos e acompanham cada etapa do atendimento.',
    description: 'Aplicações web sob medida, com interfaces responsivas, APIs e bancos de dados.',
    items: [
      { label: 'Portais e sistemas internos', icon: WindowAppsRegular },
      { label: 'APIs REST e serviços backend', icon: ServerRegular },
      { label: 'Interfaces com Angular ou React', icon: WindowDevToolsRegular },
    ]
  },
  {
    title: 'Microsoft Dynamics 365', color: 'orange',
    icon: BuildingPeopleRegular,
    example: 'Configurar o CRM para distribuir oportunidades entre vendedores e avisar quando for hora de retomar o contato.',
    description: 'Personalização de soluções de CRM e conexão com processos de gestão empresarial.',
    items: [
      { label: 'Customizações no Dynamics 365 CRM', icon: PeopleSettingsRegular },
      { label: 'Integração com Business Central', icon: BriefcaseRegular },
      { label: 'Automação com Power Platform', icon: ArrowSyncCircleRegular },
    ]
  },
  {
    title: 'Integrações e automações', color: 'teal',
    icon: FlowRegular,
    example: 'Conectar a loja virtual ao sistema de gestão para registrar pedidos e atualizar o estoque a cada venda.',
    description: 'Conexão de aplicações e dados para reduzir tarefas manuais e manter informações sincronizadas.',
    items: [
      { label: 'Integração entre sistemas e APIs', icon: PlugConnectedRegular },
      { label: 'Mensageria e serviços distribuídos', icon: MailMultipleRegular },
      { label: 'Automação de fluxos de dados', icon: DatabaseArrowRightRegular },
    ]
  }
];

function Services() {
  return <section id="servicos" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">O QUE OFEREÇO</div><h2>Serviços de software</h2><p>Da interface à integração entre sistemas, soluções para necessidades reais do seu negócio.</p></div>
    <div className="service-grid">{services.map(service => <article className={'service-card ' + service.color} key={service.title}>
      <div className="service-icon" aria-hidden="true"><service.icon /></div>
      <h3>{service.title}</h3><p>{service.description}</p>
      <ul>{service.items.map(item => (
        <li key={item.label}><item.icon aria-hidden="true" />{item.label}</li>
      ))}</ul>
      <div className="project-example">
        <h4>Exemplo de projeto</h4>
        <p>{service.example}</p>
      </div>
    </article>)}</div>
  </div></section>;
}

const technologies = [
  [ServerRegular, 'Backend', 'C# · .NET · ASP.NET Core · Entity Framework'],
  [WindowAppsRegular, 'Frontend', 'Angular · React · TypeScript · JavaScript'],
  [DesktopSyncRegular, 'CRM e integração', 'Dynamics 365 · Business Central · Azure Service Bus · RabbitMQ'],
  [DatabaseRegular, 'Dados e entrega', 'SQL Server · PostgreSQL · Oracle · Docker · Azure DevOps']
] as const;

function Technologies() {
  return <section id="tecnologias" className="section tech"><div className="container tech-layout">
    <div><div className="kicker">TECNOLOGIAS</div><h2>Ferramentas para cada camada.</h2><p>Uma combinação de tecnologias para construir, conectar e manter aplicações corporativas.</p></div>
    <div className="tech-list">{technologies.map(([Icon, title, description]) => <div key={title}><h3><Icon aria-hidden="true" />{title}</h3><p>{description}</p></div>)}</div>
  </div></section>;
}

const steps = [
  [ChatMultipleRegular, 'Entendimento', 'Conversamos sobre o desafio, os usuários e os sistemas envolvidos.'],
  [TaskListSquareLtrRegular, 'Planejamento', 'Definimos o escopo, as prioridades e a solução técnica.'],
  [WindowConsoleRegular, 'Desenvolvimento', 'Implemento e valido as entregas de forma incremental.'],
  [RocketRegular, 'Entrega', 'Organizo a disponibilização e as orientações para continuidade.']
] as const;

function Approach() {
  return <section id="abordagem" className="section light"><div className="container">
    <div className="section-heading"><div className="kicker">COMO TRABALHO</div><h2>Um caminho claro para o projeto.</h2></div>
    <div className="steps">{steps.map(([Icon, title, description], index) => <article key={title}>
      <span><Icon aria-hidden="true" />{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p>
    </article>)}</div>
  </div></section>;
}

const medCoreInterest = 'MedCore — Demonstração';

function Contact({ interest, onInterest }: { interest: string; onInterest: (value: string) => void }) {
  const [status, setStatus] = useState('');
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = String(data.get('service'));
    const subject = 'Projeto Dev Nord — ' + service;
    const body = [
      'Olá, Dev Nord!',
      '',
      'Meu nome é ' + data.get('name') + '.',
      'Telefone de contato: ' + data.get('phone'),
      'Área de interesse: ' + service,
      '',
      data.get('message'),
    ].join('\n');
    window.location.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('Para concluir, envie a mensagem no seu aplicativo de e-mail.');
  }
  return <section id="contato" className="contact"><div className="container contact-layout">
    <div><div className="kicker">CONTATO</div><h2>Vamos conversar sobre seu projeto?</h2><p>Conte o que você precisa e abra uma mensagem no seu aplicativo de e-mail.</p></div>
    <form id="contact-form" onSubmit={prepareEmail}>
      <label htmlFor="name">Seu nome</label><input id="name" name="name" autoComplete="name" required placeholder="Como posso chamar você?" />
      <label htmlFor="phone">Telefone de contato</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="(11) 99999-9999" />
      <label htmlFor="service">Área de interesse</label><select id="service" name="service" value={interest} onChange={event => onInterest(event.target.value)}>
        <option>{medCoreInterest}</option>
        <option>Desenvolvimento Full Stack</option><option>Microsoft Dynamics 365</option><option>Integrações e automações</option><option>Outro projeto</option>
      </select>
      <label htmlFor="message">Sobre o projeto</label><textarea id="message" name="message" rows={3} required placeholder="Descreva brevemente sua necessidade" />
      <button className="button primary" type="submit">Preparar e-mail <SendRegular aria-hidden="true" /></button>
      <p id="form-status" role="status">{status}</p>
    </form>
  </div></section>;
}

function App() {
  const [interest, setInterest] = useState('Desenvolvimento Full Stack');
  const main = useRef<HTMLElement>(null);
  usePageMotion(main);
  return <><Header /><main ref={main}>
    <div className="intro" aria-hidden="true">
      <div className="intro-mark" />
      <div className="intro-track"><div /></div>
    </div>
    <Hero /><Services />
    <Products onDemo={() => setInterest(medCoreInterest)} />
    <Technologies /><Approach />
    <Contact interest={interest} onInterest={setInterest} />
  </main>
    <footer><div className="container footer-inner">
      <Brand />
      <span>© {new Date().getFullYear()} Dev Nord. Todos os direitos reservados.</span>
      <a href="#inicio">Voltar ao início <ArrowUpRegular aria-hidden="true" /></a>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
