import React from 'react'
import clsx from "clsx";

export default class BtnGroup extends React.Component {
  constructor(props) {
    super(props)
    this.state = { active: null }
  }

  handleButton = (side) => {
    this.setState({ active: side })
  }
  render() {

     const { active } = this.state;

    const leftClass = clsx(
    "btn",
    "btn-secondary",
    "left",
    active === 'left' && "active"
  );

  const rightClass = clsx(
    "btn",
    "btn-secondary",
    "right",
    active === 'right' && "active"
  );
  return (
      <div className="btn-group" role="group">
        <button type="button" className={leftClass} onClick={() => this.handleButton('left')}>Left</button>
        <button type="button" className={rightClass} onClick={() => this.handleButton('right')}>Right</button>
      </div>
    )
  }
}