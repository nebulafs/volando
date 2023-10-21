import { Link, useRouteError } from 'react-router-dom';
// import { ScreenRoutes } from "./routes/screenroutes";

export const ErrorPage = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const error = useRouteError() as any;
  console.error(error);

  return (
    <div id='error-page'>
      <h1>Oops!</h1>
      <p>Well that was not supposed to happen.</p>
      <p>{error.statusText || error.message}</p>
      <p>
        <Link to='/'>
          <button type='button'>Back to homepage</button>
        </Link>
      </p>
    </div>
  );
};
