import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div id='error-page'>
      <h1>Oops!</h1>
      <p>We can&apos;t find that page.</p>
      <div>
        <Link to='/'>
          <button type='button'>Back to homepage</button>
        </Link>
      </div>
    </div>
  );
};
