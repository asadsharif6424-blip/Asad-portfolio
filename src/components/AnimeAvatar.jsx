
export default function AnimeAvatar() {
  return (
    <div className="robot-scene">
      <div className="robot-glow" />

      <div className="robot">
        <div className="robot-antenna">
          <span />
        </div>

        <div className="robot-ear left" />
        <div className="robot-ear right" />

        <div className="robot-head">
          <div className="robot-shine" />

          <div className="robot-eyes">
            <span className="robot-eye">
              <i />
            </span>
            <span className="robot-eye">
              <i />
            </span>
          </div>

          <div className="robot-mouth" />
          <div className="robot-blush left" />
          <div className="robot-blush right" />
        </div>

        <div className="robot-neck" />

        <div className="robot-body">
          <div className="robot-core">✦</div>
          <div className="robot-body-light" />
        </div>

        <div className="robot-arm left" />
        <div className="robot-arm right" />
      </div>

      <div className="robot-shadow" />
    </div>
  );
}
