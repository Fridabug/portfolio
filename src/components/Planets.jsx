import { interpolatePath } from 'cirque';

import React from 'react'

function Planets() {
  let render;

  return (
    <div className="animation">
      <div className="planet-large planet">
          <div className="rotation-medium">
          <div className="planet-medium planet"></div>
          </div>
          <div className="rotation-small">
          <div className="planet-small planet"></div>
          </div>
      </div>
    </div>
  )
}

export default Planets