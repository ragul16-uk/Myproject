import React, { Component } from 'react'

 class Counter extends Component {
    state={count:0}
    handleAdd =() =>{
    this.setState({count:this.state.count+1})//to update values
    }
    handleSub =() =>{
        this.setState({count:this.state.count-1})//to update values
        }
    
  render() {
    return (
      <div>
        <center>
        <h1 style={{color:"blue",marginLeft:"10px"}}>
            Welcome to Counter!!!
        </h1>
        <button onClick={this.handleAdd}>
            +
        </button>
        <h1>
            {this.state.count}
        </h1>
        <button onClick={this.handleSub}>
            -
        </button>
        </center>
        
      </div>
    )
  }
}

export default Counter