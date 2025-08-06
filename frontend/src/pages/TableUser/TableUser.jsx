import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import './TableUser.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

/**
 * Exibição e gestão de usuário
 * - Validação de tipo (C/F) durante edição
 */

function TableUser() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editUserId, setEditUserId] = useState(null);
  const [editValues, setEditValues] = useState({ 
    cardcode: '',   
    cardname: '', 
    cardtype: ''
  });

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/ocrd');
      setData(response.data);
      setFilteredData(response.data);
    } catch(error) {
      console.error('TableUser.jsx(ConnectDB) Erro ao buscar banco de dados OCRD', error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/ocrd/deletar/${id}`);
      setData(data.filter((user) => user.id !== id));
      setFilteredData(filteredData.filter((user) => user.id !== id));
      toast.success("Usuário deletado com sucesso!");
    } catch(error) {
      console.error('TableUser.jsx(RemoveUser) Erro ao deletar', error);
      toast.error("Erro ao deletar usuário.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredData(data);
    } else {
      const filtered = data.filter(
        (user) =>
          user.cardcode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.cardname.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchTerm, data]);

  const startEditing = (user) => {
    setEditUserId(user.id);
    setEditValues({
      cardcode: user.cardcode, 
      cardname: user.cardname, 
      cardtype: user.cardtype
    });    
  };

  const handleChange = (e) => {
    setEditValues({...editValues, [e.target.name]: e.target.value});
  };

  const saveEdit = async (id) => {
    const tipo = editValues.cardtype?.toUpperCase();

//Validação do tipo de usuário
    if (tipo !== 'C' && tipo !== 'F') {
      toast.error("O tipo de cliente informado não existe. Use 'C' para Cliente ou 'F' para Fornecedor.");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/ocrd/editar/${id}`, {
        ...editValues,
        cardtype: tipo,
      });
      setData(data.map((user) => (user.id === id ? { ...user, ...editValues, cardtype: tipo } : user)));
      setFilteredData(filteredData.map((user) => (user.id === id ? { ...user, ...editValues, cardtype: tipo } : user)));
      setEditUserId(null);
      toast.success("Usuário editado com sucesso!");
    } catch (error) {
      console.error('TableUser(EditUser) Erro ao editar', error);
      toast.error("Erro ao editar usuário.");
    }
  };
  
  return (
    <>
      <div className="table-container">
        <div className="header-wrapper">
          <Header />
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Pesquisar por código ou nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        
        <div className="item-counter">
          {searchTerm ? (
            <>
              Mostrando <strong>{filteredData.length}</strong> usuários filtrados
              {filteredData.length !== data.length && (
                <span> (de <strong>{data.length}</strong> usuários no total)</span>
              )}
            </>
          ) : (
            <>Total de usuários: <strong>{data.length}</strong></>
          )}
        </div>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>CARDCODE</th>
                <th>CARDNAME</th>
                <th>CARDTYPE</th>
                <th>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((user) => (
                <tr key={user.id}>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type='text'
                        name='cardcode'
                        value={editValues.cardcode}
                        onChange={handleChange}
                        className='border px-2 py-1'
                      />
                    ) : (
                      user.cardcode
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type='text'
                        name='cardname'
                        value={editValues.cardname}
                        onChange={handleChange}
                        className='border px-2 py-1'
                      />
                    ) : (
                      user.cardname
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type='text'
                        name='cardtype'
                        value={editValues.cardtype}
                        onChange={handleChange}
                        className='border px-2 py-1'
                      />
                    ) : (
                      user.cardtype
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? 
                    (
                      <button onClick={() => saveEdit(user.id)} className='save-button'>SALVAR</button>
                    ) : 
                    (
                      <button onClick={() => startEditing(user)} className='edit-button'>EDITAR</button>
                    )}
                    <button onClick={() => deleteUser(user.id)} className='delete-button'>DELETAR</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="botaoHome">
            <Link to="/" className="back-button">
              Voltar para Home
            </Link>
          </div>

          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </div>
    </>
  );
}

export default TableUser;