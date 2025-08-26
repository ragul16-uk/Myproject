import React, { Component } from 'react'

class Update extends Component {
    state={name:"username"}
    update=()=>
        {
        this.setState({name:"Ragul"})

    }

    
  render() {
    return (
      <div>
      <h1>
      Welcome:{this.state.name}
      </h1>
      <button onClick={this.update}>
        Update
      </button>
      </div>
    )
  }
}

export default Update