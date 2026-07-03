import './NotFoundPage.css';
import {Header} from '../components/Header';
export function NotFoundPage(){
  return (
    <>
    <title>404 Page Not Found</title>
    <link rel="icon" type="image/png" href="home-favicon.png"></link>
    <Header />

    <div className="not-found-message">
      Page not found
    </div>
    </>
  );
}