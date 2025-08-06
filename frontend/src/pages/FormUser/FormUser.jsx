import { useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header/Header';
import './FormUser.css';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

/**
 * Formulário para cadastro de usuários (Clientes/Fornecedores)
 * Valida campos obrigatórios
 * Tipos: 'C' (Cliente) ou 'F' (Fornecedor)
 */

function FormUser() {
  const [formData, setFormData] = useState({
    cardcode: '',
    cardname: '',
    cardtype: 'C', 
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:5000/ocrd/adicionar',
        formData
      );
      console.log('FormUser.jsx(AddUser) - Os dados foram cadastrados com sucesso', response.data);
      toast.success('Usuário cadastrado com sucesso!');
      
      setFormData({ cardcode: '', cardname: '', cardtype: 'C' });
    } catch (error) {
      console.error('FormUser.jsx(AddUser) - Não foi possível cadastrar novos dados', error);

      if (error.response && error.response.data && error.response.data.error) {
        const msg = error.response.data.error;

        if (msg === 'Código de usuário já existe') {
          toast.error('Já existe um usuário com esse código!');
        } else {
          toast.error(msg); 
        }
      } else {
        toast.error('Erro inesperado ao cadastrar o usuário!');
      }
}
  };

  return (
    <>
      <div className="form-container">
        <div className="header-wrapper">
          <Header />
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <h2 className="form-title">Cadastro de usuário:</h2>

          <div className="form-group">
            <label htmlFor="cardcode" className="form-label">Código:</label>
            <input
              id="cardcode"
              type="text"
              className="form-input"
              placeholder="Digite o código do usuário"
              onChange={handleChange}
              value={formData.cardcode}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cardname" className="form-label">Nome:</label>
            <input
              id="cardname"
              type="text"
              className="form-input"
              placeholder="Digite o nome do usuário"
              onChange={handleChange}
              value={formData.cardname}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cardtype" className="form-label">Tipo de usuário:</label>
            <select
              id="cardtype"
              className="form-input"
              onChange={handleChange}
              value={formData.cardtype}
              required
            >
              <option value="C">Cliente</option>
              <option value="F">Fornecedor</option>
            </select>
          </div>

          <button type="submit" className="form-button">
            Cadastrar
          </button>
        </form>

        <div className="botaoHome">
          <Link to="/" className="back-button">
            Voltar para Home
          </Link>
        </div>
          
           {}
          <ToastContainer />
      </div>
    </>
  );
}

export default FormUser;
