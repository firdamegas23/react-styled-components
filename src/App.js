import logo from './logo.svg';
import './App.css';
import styled from 'styled-components';

const Heading1 = styled.h1`
  font-size: 2.5rem;
  color: #FFB6A6;
  text-align: center;
`;

const Heading2 = styled.h2`
  font-size: 2rem;
  color: #FFB6A6;
  text-align: center;
`;

const Heading3 = styled.h3`
  font-size: 1.75rem;
  color: #FFB6A6;
  text-align: center;
`;

const Heading4 = styled.h4`
  font-size: 1.5rem;
  color: #FFB6A6;
  text-align: center;
`;

const Heading5 = styled.h5`
  font-size: 1.25rem;
  color: #FFB6A6;
  text-align: center;
`;

const Heading6 = styled.h6`
  font-size: 1rem;
  color: #FFB6A6;
  text-align: center;
`;

const Button = styled.button`
  padding: 8px 12px;
  height: 40px;
  color: ${props => props.secondary ? '#67A2C5' : 'white'};
  background: ${props => props.secondary ? 'white' : '#67A2C5'};
  border: 2px solid #67A2C5;
  border-radius: 4px;
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.6);
  margin-left: 20px;
  transition: background 0.3s ease-out, box-shadow 0.3 ease-out, transform 0.3 ease-out;

  // Untuk Hovernya
  &:hover {
    color: #67A2C5;
    background: white;
    box-shadow: none;
    transform: translateY(2px);
  }
`;

// Extending Styles 
const GreenButton = styled(Button)`
  color: ${props => props.secondary ? '#9BCEC1' : 'white'};
  background: ${props => props.secondary ? 'white' : '#9BCEC1'};
  border-color: #9BCEC1;

  &:hover {
    color: #9BCEC1;
  }
`;

const YellowButton = styled(Button)`
  color: black;
  background: ${props => props.secondary ? 'white' : '#FFEBD3'};
  border-color: #FFEBD3;

  &:hover {
    color: black;
  }
`;

function App() {
  return (
    <>
      <Heading1>This is Heading 1</Heading1>
      <Heading2>This is Heading 2</Heading2>
      <Heading3>This is Heading 3</Heading3>
      <Heading4>This is Heading 4</Heading4>
      <Heading5>This is Heading 5</Heading5>
      <Heading6>This is Heading 6</Heading6>
      <br/>
      <Button>Blue Button</Button>
      <Button secondary>Blue Button</Button>
      <GreenButton>Green Button</GreenButton>
      <GreenButton secondary>Green Button</GreenButton>
      <YellowButton>Yellow Button</YellowButton>
      <YellowButton secondary>Yellow Button</YellowButton>
    </>
  );
}

export default App;
