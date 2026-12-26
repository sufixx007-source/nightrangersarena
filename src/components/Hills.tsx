/** Two hills over the full width: the ground of a scene. Their colors come from the style sheet. */
export default function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
      <path className="hills-back" d="M0 74C180 14 400 18 640 66s500 40 800-28v182H0Z" />
      <path className="hills-front" d="M0 160C230 178 400 74 690 48c270-24 520 8 750 48v124H0Z" />
    </svg>
  );
}
