import { useParams } from 'react-router-dom';

const About = () => {
  const { id } = useParams();
  
  return (
    <div>
      <h1>About Page</h1>
      <p>ID: {id}</p>
    </div>
  );
};
export default About;