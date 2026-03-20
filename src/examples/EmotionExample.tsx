import styled from '@emotion/styled';

const Button = styled.button`
  padding: 24px;
  background-color: hotpink;
  font-size: 24px;
  border-radius: 4px;
  color: black;
  font-weight: bold;
  &:hover {
    color: white;
  }
`;

export function EmotionExample() {
  return <Button>Click me</Button>;
}
