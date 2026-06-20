import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

/**
 * Loan input form with validation feedback.
 */
function EMIForm({ values, errors, onChange, onReset }) {
  const fields = [
    {
      id: 'loanAmount',
      label: 'Loan Amount',
      placeholder: 'e.g. 500000',
      prefix: '₹',
      suffix: null,
      type: 'number',
      min: 0,
      step: 1000,
    },
    {
      id: 'interestRate',
      label: 'Annual Interest Rate',
      placeholder: 'e.g. 8.5',
      prefix: null,
      suffix: '%',
      type: 'number',
      min: 0,
      max: 100,
      step: 0.1,
    },
    {
      id: 'tenureYears',
      label: 'Loan Tenure',
      placeholder: 'e.g. 20',
      prefix: null,
      suffix: 'Years',
      type: 'number',
      min: 1,
      max: 50,
      step: 1,
    },
  ];

  return (
    <Form noValidate onSubmit={(e) => e.preventDefault()}>
      <Row className="g-3">
        {fields.map((field) => (
          <Col xs={12} md={4} key={field.id}>
            <Form.Group controlId={field.id}>
              <Form.Label className="form-label-custom">{field.label}</Form.Label>
              <InputGroup hasValidation>
                {field.prefix && (
                  <InputGroup.Text className="input-addon">{field.prefix}</InputGroup.Text>
                )}
                <Form.Control
                  type={field.type}
                  name={field.id}
                  value={values[field.id]}
                  onChange={onChange}
                  placeholder={field.placeholder}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  isInvalid={!!errors[field.id]}
                  className="form-control-custom"
                  aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
                />
                {field.suffix && (
                  <InputGroup.Text className="input-addon">{field.suffix}</InputGroup.Text>
                )}
                <Form.Control.Feedback type="invalid" id={`${field.id}-error`}>
                  {errors[field.id]}
                </Form.Control.Feedback>
              </InputGroup>
            </Form.Group>
          </Col>
        ))}
      </Row>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <Button variant="outline-secondary" onClick={onReset} className="btn-reset">
          Reset
        </Button>
      </div>
    </Form>
  );
}

export default EMIForm;
