import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { formatINRPrecise } from '../utils/formatCurrency';

/**
 * Displays calculated EMI metrics in styled result cards.
 */
function EMIResults({ results, isValid }) {
  const cards = [
    {
      id: 'emi',
      label: 'Monthly EMI',
      value: results.emi,
      icon: '📅',
      highlight: true,
    },
    {
      id: 'interest',
      label: 'Total Interest Payable',
      value: results.totalInterest,
      icon: '📈',
      highlight: false,
    },
    {
      id: 'total',
      label: 'Total Payment',
      value: results.totalPayment,
      icon: '💰',
      highlight: false,
      subtitle: 'Principal + Interest',
    },
  ];

  return (
    <section className="results-section" aria-live="polite">
      <h2 className="section-title">Calculation Results</h2>
      <Row className="g-3">
        {cards.map((card) => (
          <Col xs={12} md={4} key={card.id}>
            <div
              className={`result-card ${card.highlight ? 'result-card--highlight' : ''} ${
                !isValid ? 'result-card--empty' : ''
              }`}
            >
              <div className="result-card__icon" aria-hidden="true">
                {card.icon}
              </div>
              <p className="result-card__label">{card.label}</p>
              {card.subtitle && <p className="result-card__subtitle">{card.subtitle}</p>}
              <p className="result-card__value">
                {isValid ? formatINRPrecise(card.value) : '—'}
              </p>
            </div>
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default EMIResults;
