import Button from 'react-bootstrap/Button';

/**
 * Branded button linking to Digital Heroes website.
 */
function DigitalHeroesButton() {
  const handleClick = () => {
    window.open('https://digitalheroesco.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      variant="primary"
      className="btn-digital-heroes"
      onClick={handleClick}
      aria-label="Built for Digital Heroes — opens digitalheroesco.com in a new tab"
    >
      Built for Digital Heroes
    </Button>
  );
}

export default DigitalHeroesButton;
