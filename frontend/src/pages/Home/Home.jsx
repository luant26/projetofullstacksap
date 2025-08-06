import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import './Home.css';

function Home() {
  return (
    <>
      <div className="home-container">
        <Header />
        <div className="welcome-box">
          <h2>Seja bem-vindo ao SAP</h2>
          <p>Escolha uma das opções abaixo para navegar:</p>
          <div className="button-group">
            <Link to="/tabela/pn" className="home-button">TABELA PN</Link>
            <Link to="/adicionar/pn" className="home-button">ADICIONAR PN</Link>
            <Link to="/tabela/item" className="home-button">TABELA ITEMS</Link>
            <Link to="/adicionar/item" className="home-button">ADICIONAR ITEMS</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
