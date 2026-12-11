import { Component } from 'react'

/** If the 3D scene throws (lost WebGL context, driver bug), show the static fallback instead of breaking the page. */
export default class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
