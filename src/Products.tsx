import { useRef, useState } from 'react';
import {
  ArrowUpRightRegular, CalendarLtrRegular, DataPieRegular, DismissRegular,
  DocumentHeartPulseRegular, PeopleQueueRegular, ZoomInRegular,
} from '@fluentui/react-icons';
import './products.css';

const screens = [
  {
    title: 'Recepção', icon: PeopleQueueRegular, file: 'visao-geral',
    text: 'Confirme a chegada dos pacientes, acompanhe a fila de cada médico e chame o próximo paciente pelo painel.',
    alt: 'Visão geral com a fila por médico e os horários do dia',
  },
  {
    title: 'Agenda', icon: CalendarLtrRegular, file: 'agenda',
    text: 'Marque consultas e retornos, confira o convênio de cada paciente e reagende horários quando os planos mudarem.',
    alt: 'Agenda com horários, profissionais e tipos de consulta',
  },
  {
    title: 'Prontuário', icon: DocumentHeartPulseRegular, file: 'prontuario',
    text: 'Retome o histórico do paciente a cada consulta. Registre a evolução do tratamento e reúna receitas e atestados na mesma ficha.',
    alt: 'Prontuário com a evolução do paciente e acesso aos documentos',
  },
  {
    title: 'Financeiro', icon: DataPieRegular, file: 'financeiro',
    text: 'Confira os pagamentos recebidos no dia, veja os valores por profissional e imprima o relatório de fechamento.',
    alt: 'Resumo dos recebimentos do dia com valores por profissional',
  },
];

export function Products({ onDemo }: { onDemo: () => void }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const screen = screens[active];
  const src = import.meta.env.BASE_URL + 'medcore/' + screen.file + '.png';

  return <section id="produtos" className="section products" aria-labelledby="product-title">
    <div className="container product-layout">
      <div className="product-copy">
        <div className="kicker">PRODUTOS</div>
        <h2 id="product-title">MedCore</h2>
        <p>Da primeira consulta ao fechamento do dia, sua clínica reúne agenda, prontuários e recebimentos em um só lugar.</p>
        <div className="product-options" role="group" aria-label="Explore as telas do MedCore">
          {screens.map(({ title, icon: Icon }, index) =>
            <button key={title} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <Icon aria-hidden="true" />{title}
            </button>
          )}
        </div>
        <p className="product-detail" aria-live="polite">{screen.text}</p>
      </div>
      <button className="product-preview" type="button" onClick={() => {
        dialog.current?.showModal();
        const area = viewport.current;
        if (area) area.scrollTo((area.scrollWidth - area.clientWidth) / 2, 0);
      }}>
        <img src={src} alt={screen.alt} loading="lazy" />
        <span><ZoomInRegular aria-hidden="true" /> Ampliar tela</span>
      </button>
      <a className="button primary" href="#contato" onClick={onDemo}>Solicitar demonstração <ArrowUpRightRegular aria-hidden="true" /></a>
    </div>
    <dialog ref={dialog} className="product-dialog" aria-label={'MedCore — ' + screen.title}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <header>MedCore · {screen.title}
        <button type="button" aria-label="Fechar" onClick={() => dialog.current?.close()}><DismissRegular aria-hidden="true" /></button>
      </header>
      <div ref={viewport}><img src={src} alt={screen.alt} loading="lazy" /></div>
    </dialog>
  </section>;
}
