import { useCountUp } from '../../hooks/useCountUp';

/**
 * Animated number. Server/first paint renders the final value (so assistive
 * tech and no-JS visitors get the real figure), then it counts up on reveal.
 */
export function CountUp({ target, duration, threshold, className = '' }) {
  const { ref, value } = useCountUp(target, { duration, threshold });
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

export default CountUp;
