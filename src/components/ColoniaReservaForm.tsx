import {useState, type FormEvent} from 'react';
import {Button} from '../ui';
import {formatBRL, whatsappLink, type ColoniaEdition} from '../data';

const UNSURE = 'Ainda não sei';
const AGES = [6, 7, 8, 9, 10, 11, 12];

/**
 * Reserva da Colônia de Férias. O site não tem backend: o formulário monta a
 * mensagem com semana, período, pacote e idade e abre o WhatsApp da escola
 * com ela pré-preenchida (mesmo modelo do InCompanyForm). Nenhum campo é
 * obrigatório: o que a família deixar em branco a escola pergunta na conversa,
 * então o botão sempre leva ao WhatsApp. Usa o estilo `.ic-form`.
 */
export function ColoniaReservaForm({edition}: {edition: ColoniaEdition}) {
  const weeks = edition.weeks ?? [];
  const defaultPackage = edition.packages.find((pkg) => pkg.highlight) ?? edition.packages[0];
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();

    const details = [
      weeks.length > 1 && `Semana: ${get('semana')}`,
      `Período: ${get('periodo')}`,
      `Pacote: ${get('pacote')}`,
      `Idade da criança: ${get('idade')}`,
      get('nome') && `Nome da criança: ${get('nome')}`,
    ].filter(Boolean);
    const message = [`Olá! Quero reservar uma vaga na ${edition.whatsappName} da Desenhe.`, '', ...details];
    window.open(whatsappLink(message.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <form className="ic-form colonia-reserva__form" onSubmit={onSubmit} noValidate>
      {weeks.length > 1 && (
        <label className="ic-form__field ic-form__field--wide">
          <span>Semana</span>
          <select name="semana" defaultValue={weeks[0].label}>
            {weeks.map((week) => (
              <option key={week.label} value={`${week.label} (${week.description.toLowerCase()})`}>
                {week.label}: {week.description.toLowerCase()}
              </option>
            ))}
            <option value="As duas semanas">As duas semanas</option>
            <option value={UNSURE}>{UNSURE}</option>
          </select>
        </label>
      )}
      <label className="ic-form__field">
        <span>Período</span>
        <select name="periodo" defaultValue="Manhã (9h às 12h)">
          <option value="Manhã (9h às 12h)">Manhã, 9h às 12h</option>
          <option value="Tarde (14h às 17h)">Tarde, 14h às 17h</option>
          <option value={UNSURE}>{UNSURE}</option>
        </select>
      </label>
      <label className="ic-form__field">
        <span>Idade da criança</span>
        <select name="idade" defaultValue="">
          <option value="" disabled>
            Escolha
          </option>
          {AGES.map((age) => (
            <option key={age} value={`${age} anos`}>
              {age} anos
            </option>
          ))}
        </select>
      </label>
      <label className="ic-form__field ic-form__field--wide">
        <span>Pacote</span>
        <select name="pacote" defaultValue={`${defaultPackage.title} (${formatBRL(defaultPackage.price)})`}>
          {edition.packages.map((pkg) => (
            <option key={pkg.id} value={`${pkg.title} (${formatBRL(pkg.price)})`}>
              {pkg.title}: {formatBRL(pkg.price)}
            </option>
          ))}
          <option value={UNSURE}>{UNSURE}</option>
        </select>
      </label>
      <label className="ic-form__field ic-form__field--wide">
        <span>Nome da criança (opcional)</span>
        <input name="nome" type="text" autoComplete="off" />
      </label>
      <div className="ic-form__actions">
        <Button type="submit" label="Reservar pelo WhatsApp" variant="primary" size="sm" />
        <span className="ic-form__hint" role="status">
          {sent
            ? 'A conversa abriu em outra aba: é só enviar a mensagem.'
            : 'A mensagem abre pronta no WhatsApp: é só enviar.'}
        </span>
      </div>
    </form>
  );
}
