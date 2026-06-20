import { useState, useMemo, useCallback } from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';

import EMIForm from './components/EMIForm';
import EMIResults from './components/EMIResults';
import EMIChart from './components/EMIChart';
import Footer from './components/Footer';
import DigitalHeroesButton from './components/DigitalHeroesButton';

import { calculateEMI, getChartData } from './utils/emiCalculator';
import { validateField, validateForm, INITIAL_FORM_VALUES } from './utils/validation';

import './App.css';

/**
 * Root application — orchestrates form state, validation, and EMI calculations.
 */
function App() {
  const [values, setValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Real-time validation: show errors only for touched fields
  const visibleErrors = useMemo(() => {
    const activeErrors = {};
    Object.keys(errors).forEach((key) => {
      if (touched[key]) activeErrors[key] = errors[key];
    });
    return activeErrors;
  }, [errors, touched]);

  const { isValid } = useMemo(() => validateForm(values), [values]);

  // Recalculate EMI whenever inputs change and are valid
  const results = useMemo(() => {
    if (!isValid) {
      return { emi: 0, totalInterest: 0, totalPayment: 0, principal: 0 };
    }
    return calculateEMI(
      Number(values.loanAmount),
      Number(values.interestRate),
      Number(values.tenureYears)
    );
  }, [values, isValid]);

  const chartData = useMemo(
    () => getChartData(results.principal, results.totalInterest),
    [results.principal, results.totalInterest]
  );

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldError = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) {
        next[name] = fieldError;
      } else {
        delete next[name];
      }
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    setValues(INITIAL_FORM_VALUES);
    setErrors({});
    setTouched({});
  }, []);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <Container>
          <div className="header-content">
            <div>
              <h1 className="app-title">EMI Calculator</h1>
              <p className="app-subtitle">
                Plan your loan with instant monthly installment estimates
              </p>
            </div>
            <DigitalHeroesButton />
          </div>
        </Container>
      </header>

      <main className="app-main">
        <Container>
          <Card className="calculator-card shadow-sm">
            <Card.Body className="p-4 p-md-5">
              <section className="form-section">
                <h2 className="section-title">Loan Details</h2>
                <EMIForm
                  values={values}
                  errors={visibleErrors}
                  onChange={handleChange}
                  onReset={handleReset}
                />
              </section>

              <hr className="section-divider" />

              <EMIResults results={results} isValid={isValid} />

              <hr className="section-divider" />

              <EMIChart chartData={chartData} isValid={isValid} />
            </Card.Body>
          </Card>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default App;
