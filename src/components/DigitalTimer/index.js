import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {isStarted: false, timeElaspedInSeconds: 0, timeLimit: 25}

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onStartPause = () => {
    const {isStarted, timeElaspedInSeconds, timeLimit} = this.state
    const isTimerCompleted = timeElaspedInSeconds === timeLimit * 60

    if (isTimerCompleted) {
      this.setState({timeElaspedInSeconds: 0})
    }

    if (isStarted) {
      clearInterval(this.timerId)
    } else {
      this.timerId = setInterval(this.tick, 1000)
    }

    this.setState(prevState => ({isStarted: !prevState.isStarted}))
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isStarted: false,
      timeElaspedInSeconds: 0,
      timeLimit: 25,
    })
  }

  tick = () => {
    const {timeElaspedInSeconds, timeLimit} = this.state
    const isTimerCompleted = timeElaspedInSeconds === timeLimit * 60

    if (isTimerCompleted) {
      clearInterval(this.timerId)
      this.setState({isStarted: false})
    } else {
      this.setState(prev => ({
        timeElaspedInSeconds: prev.timeElaspedInSeconds + 1,
      }))
    }
  }

  onDecrement = () => {
    const {timeLimit} = this.state
    if (timeLimit > 1) {
      this.setState(prevState => ({
        timeLimit: prevState.timeLimit - 1,
      }))
    }
  }

  onIncrement = () => {
    this.setState(prevState => ({
      timeLimit: prevState.timeLimit + 1,
    }))
  }

  getElaspedTime = () => {
    const {timeLimit, timeElaspedInSeconds} = this.state
    const totalSeconds = timeLimit * 60 - timeElaspedInSeconds
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60

    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`

    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const {isStarted, timeElaspedInSeconds, timeLimit} = this.state
    const isButtonDisabled = timeElaspedInSeconds > 0

    const iconImage = isStarted
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png '
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png '
    const iconText = isStarted ? 'pause icon' : 'play icon'
    const icon = isStarted ? 'Pause' : 'Start'
    const timerStatus = isStarted ? 'Running' : 'Paused'

    return (
      <div className="bg-container">
        <h1 className="main-heading">Digital Timer</h1>
        <div className="timer-container">
          <div className="container">
            <div className="show-time-container">
              <h1 className="timer">{this.getElaspedTime()}</h1>
              <p className="status">{timerStatus}</p>
            </div>
          </div>
          <div className="show-buttons-container">
            <div className="toggle-buttons-container">
              <button
                type="button"
                className="button"
                onClick={this.onStartPause}
              >
                <img className="btn-img" src={iconImage} alt={iconText} />
                <h1 className="btn-text">{icon}</h1>
              </button>
              <button type="button" onClick={this.onReset} className="button">
                <img
                  className="btn-img"
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                />
                <h1 className="btn-text">Reset</h1>
              </button>
            </div>
            <p>Set Timer Limit</p>
            <div className="count-button-container">
              <button
                type="button"
                disabled={isButtonDisabled}
                onClick={this.onDecrement}
                className="button"
              >
                -
              </button>
              <p className="count">{timeLimit}</p>
              <button
                type="button"
                disabled={isButtonDisabled}
                onClick={this.onIncrement}
                className="button"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
