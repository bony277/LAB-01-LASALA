import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor(props) {
    super(props);
    this.state = {
      likes: 0,
      dislikes: 0
    };

    this.handleLike = this.handleLike.bind(this);
    this.handleDislike = this.handleDislike.bind(this);
  }

  handleLike() {
    this.setState((prevState) => ({ likes: prevState.likes + 1 }));
  }

  handleDislike() {
    this.setState((prevState) => ({ dislikes: prevState.dislikes + 1 }));
  }

  render() {
    const { likes, dislikes } = this.state;
    const total = likes + dislikes;

    return (
      <div className="app-center"> 
        <div className="content-rating">
          <p className="content-text">
            <b>COMPUTER COMMUNICATION DEVELOPMENT INSTITUTE</b> <br />
           <p>Rizal St.,Sorsogon City</p>
           <p><b>CYBERSECURITY</b></p>
            Cybersecurity plays a vital role in today's interconnected world. Users must be vigilant and adopt safety measures like encryption and multi-factor authentication to protect their data.
          </p>

          <div className="rating-buttons">
            <button type="button" className="like" onClick={this.handleLike}>
              👍 Like ({likes})
            </button>
            <button type="button" className="dislike" onClick={this.handleDislike}>
              👎 Dislike ({dislikes})
            </button>
          </div>

          <p className="total">Total Votes: {total}</p>
        </div>
      </div>
    );
  }
}

export default ContentRating;