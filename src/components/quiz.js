import React, { Component } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

// Wrapper for useParams and useNavigate
const withRouter = (WrappedComponent) => (props) => {
  const params = useParams();
  const navigate = useNavigate();
  return <WrappedComponent {...props} params={params} navigate={navigate} />;
};

class Quiz extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [],
      currentQuestionIndex: 0,
      userAnswers: {},
      loading: true,
    };
    this.handleOptionChange = this.handleOptionChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  async componentDidMount() {
    const { params } = this.props;
    try {
      const response = await axios.get(`http://localhost:5000/api/quiz/${params.quizId}`);
      this.setState({ questions: response.data, loading: false });
    } catch (error) {
      console.error("Failed to fetch questions", error);
      this.setState({ loading: false });
    }
  }

  handleOptionChange(e) {
    const { currentQuestionIndex } = this.state;
    this.setState({
      userAnswers: {
        ...this.state.userAnswers,
        [currentQuestionIndex]: e.target.value,
      },
    });
  }

  async handleSubmit() {
    const { user, setResult, navigate, params } = this.props;
    const { userAnswers } = this.state;
    try {
      const response = await axios.post(`http://localhost:5000/api/quiz/submit`, {
        userId: user.id,
        quizId: params.quizId,
        answers: Object.values(userAnswers),
      });
      setResult(response.data);
      navigate('/result');
    } catch (error) {
      console.error("Submission failed", error);
    }
  }

  render() {
    const { questions, currentQuestionIndex, userAnswers, loading } = this.state;
    const { user } = this.props;

    if (loading) return <div>Loading quiz...</div>;
    if (questions.length === 0) return <div>No questions found for this quiz.</div>;
    if (!user) return <div>Please log in to take the quiz.</div>;

    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div className="quiz-container">
        <h3>Question {currentQuestionIndex + 1} of {questions.length}</h3>
        <p>{currentQuestion.question_text}</p>
        <div className="options">
          {currentQuestion.options.map((option, index) => (
            <label key={index}>
              <input
                type="radio"
                name={`question-${currentQuestionIndex}`}
                value={option}
                checked={userAnswers[currentQuestionIndex] === option}
                onChange={this.handleOptionChange}
              />
              {option}
            </label>
          ))}
        </div>
        <div className="navigation-buttons">
          {currentQuestionIndex > 0 && (
            <button onClick={() => this.setState({ currentQuestionIndex: currentQuestionIndex - 1 })}>Previous</button>
          )}
          {currentQuestionIndex < questions.length - 1 ? (
            <button onClick={() => this.setState({ currentQuestionIndex: currentQuestionIndex + 1 })}>Next</button>
          ) : (
            <button onClick={this.handleSubmit}>Submit</button>
          )}
        </div>
      </div>
    );
  }
}

export default withRouter(Quiz);