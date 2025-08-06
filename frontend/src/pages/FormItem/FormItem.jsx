import { useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header/Header';
import './FormItem.css';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


//Formulário para cadastro de itens

function FormItem() {
  const [formData, setFormData] = useState({
    itemcode: '',
    itemname: '',
    quantity: 0, 
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
//Converte quantity para inteiro, outros campos mantém como string
    setFormData((prevData) => ({
      ...prevData,
      [id]: id === 'quantity' ? parseInt(value, 10) || 0 : value, 
    }));
  };

//Envio do formulário para API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:5000/oitm/adicionar',
        formData
      );
      console.log('FormItem.jsx(AddItem) - Novos dados foram cadastrados', response.data);
      toast.success('Item cadastrado com sucesso!');
      setFormData({ itemcode: '', itemname: '', quantity: 0 });
    } catch (error) {
//Tratamento específico para erro de código duplicado      
      console.error('FormItem.jsx(AddItem) - Não foi possível cadastrar novos dados', error);

      if (error.response && error.response.data && error.response.data.error) {
        const msg = error.response.data.error;

        if (msg === 'Código de item já existe!') {
          toast.error('Já existe um item com esse código!');
        } else {
          toast.error(msg); 
        }
      } else {
        toast.error('Erro inesperado ao cadastrar o item!');
      }
    }
  };

  return (
    <div className="form-container">
      <div className="header-wrapper">
        <Header />
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <h2 className="form-title">Cadastro de item:</h2>

        <div className="form-group">
          <label htmlFor="itemcode" className="form-label">Código:</label>
          <input
            id="itemcode"
            type="text"
            className="form-input"
            placeholder="Digite o código do item:"
            onChange={handleChange}
            value={formData.itemcode}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="itemname" className="form-label">Nome:</label>
          <input
            id="itemname"
            type="text"
            className="form-input"
            placeholder="Digite o nome do item:"
            onChange={handleChange}
            value={formData.itemname}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity" className="form-label">Quantidade:</label>
          <input
            id="quantity"
            type="number"
            className="form-input"
            placeholder="Digite a quantidade"
            onChange={handleChange}
            value={formData.quantity}
            required
            min="0"
          />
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

   
         <ToastContainer />

    </div>
  );
}

export default FormItem;
