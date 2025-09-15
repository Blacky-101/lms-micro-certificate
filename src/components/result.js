import React, { Component } from 'react';
import axios from 'axios';

class Result extends Component {
  constructor(props) {
    super(props);
    this.handleDownload = this.handleDownload.bind(this);
  }

  async handleDownload() {
    const { result } = this.props;
    if (!result || !result.result || !result.result.id) {
      console.error("No result data to download.");
      return;
    }
    
    try {
      const res = await axios.get(
        `http://localhost:5000/api/certificate/${result.result.id}`,
        { responseType: 'blob' }
      );
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'certificate.pdf');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error("Failed to download certificate", error);
    }
  }

  render() {
    const { result } = this.props;
    if (!result) {
      return <div>No result data available. Please complete a quiz.</div>;
    }

    const { finalScore, passStatus } = result;

    return (
      <div className="result-container">
        <h2>Quiz Result</h2>
        <p>Your Score: <strong>{finalScore.toFixed(2)}%</strong></p>
        <p>Status: <span style={{ color: passStatus ? 'green' : 'red' }}>
          <strong>{passStatus ? 'Passed' : 'Failed'}</strong>
        </span></p>
        {passStatus && (
          <button onClick={this.handleDownload}>Download Certificate</button>
        )}
      </div>
    );
  }
}

export default Result;