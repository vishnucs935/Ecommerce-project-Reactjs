import './NotFoundPage.css';
import {Header} from '../components/Header';
export function NotFoundPage({cart}){
  return (
    <>
    <title>404 Page Not Found</title>
    <link rel="icon" type="image/png" href="home-favicon.png"></link>
    <Header cart={cart} />

    <div className="not-found-message">
      Page not found
    </div>
    </>
  );
}