/**
 * Illustrative transaction diagram for institutional buyers, built from text
 * and CSS rules. Three generic originators feed a pool; the pool supports
 * proposed notes; bitcoin collateral sits under the loans. The numbers match
 * the ordered list on the page, which is the text equivalent, so the figure
 * itself is hidden from assistive technology. Stacks vertically under 900px.
 */
export function PoolDiagram() {
  return (
    <div className="dcc-pool" aria-hidden="true">
      <div className="dcc-pool__origs">
        {["A", "B", "C"].map((name) => (
          <div className="dcc-flow__box dcc-pool__orig" key={name}>
            <strong>Originator {name}</strong>
            <span>Loans secured by bitcoin</span>
          </div>
        ))}
      </div>
      <div className="dcc-pool__in">
        <span className="dcc-arrow" />
        <span className="dcc-pool__in-mid">
          <span className="dcc-num">1</span>
          <span className="dcc-arrow" />
        </span>
        <span className="dcc-arrow" />
      </div>
      <div className="dcc-flow__box dcc-pool__pool">
        <strong>Pool of eligible loans</strong>
        <span>Multiple originators, one standard</span>
      </div>
      <div className="dcc-flow__arrow dcc-pool__a2">
        <span className="dcc-num">2</span>
        <span className="dcc-arrow" />
      </div>
      <div className="dcc-flow__box dcc-flow__box--proposed dcc-pool__notes">
        <strong>Proposed notes</strong>
        <span>Backed by the pool</span>
      </div>
      <div className="dcc-flow__arrow dcc-pool__a3">
        <span className="dcc-num">3</span>
        <span className="dcc-arrow" />
      </div>
      <div className="dcc-flow__box dcc-pool__buyers">
        <strong>Institutional buyers</strong>
        <span>Evaluate the pool and the notes</span>
      </div>
      <div className="dcc-pool__up">
        <span className="dcc-arrow dcc-arrow--up dcc-arrow--dashed" />
        <span className="dcc-num">4</span>
      </div>
      <div className="dcc-flow__box dcc-pool__collateral">
        <span className="dcc-num dcc-pool__four">4</span>
        <span>
          <strong>Bitcoin collateral</strong> securing each loan, under custody and control
          arrangements
        </span>
      </div>
    </div>
  );
}
