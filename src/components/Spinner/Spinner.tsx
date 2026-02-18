import SvgContainer from '../SvgContainer/SvgContainer';
import SpinnerProps from './Spinner.model';

const DEFAULT_ROTATION_SPEED = 50;

function Spinner({
  id,
  title,
  width = 50,
  height = 50,
  rotationSpeed,

  marginTop = 0,
  marginLeft = 0,
  marginRight = 0,
  marginBottom = 0,

  paddingTop = 0,
  paddingLeft = 0,
  paddingRight = 0,
  paddingBottom = 0,
  color = '#637cb5', // TODO: can be 'one of' within a theme
}: SpinnerProps) {
  const rotationSpeedParsed =
    rotationSpeed || DEFAULT_ROTATION_SPEED;
  const durationMath = 100 / (rotationSpeedParsed * 2);
  const duration = rotationSpeedParsed !== 0 ? durationMath : 1;

  return (
    <SvgContainer
      id={id}
      width={width}
      height={height}
      viewBox="0 0 100 100"
      marginTop={marginTop}
      marginLeft={marginLeft}
      paddingTop={paddingTop}
      paddingLeft={paddingLeft}
      marginRight={marginRight}
      paddingRight={paddingRight}
      marginBottom={marginBottom}
      paddingBottom={paddingBottom}
    >
      <>
        <title>{title || 'Spinner'}</title>
        {/* Raw SVG data from  https://loading.io */}
        <circle
          r="35"
          cx="50"
          cy="50"
          fill="none"
          stroke={color}
          strokeWidth={width <= 50 ? 10 : 8}
          strokeDasharray="164.93361431346415 56.97787143782138"
        >
          <animateTransform
            type="rotate"
            keyTimes="0;1"
            dur={`${duration}s`}
            repeatCount="indefinite"
            attributeName="transform"
            values="0 50 50;360 50 50"
          />
        </circle>
      </>
    </SvgContainer>
  );
}

export default Spinner;

