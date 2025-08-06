import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import './TableItem.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//Exibição e gestão de itens:

function TableItem() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editUserId, setEditUserId] = useState(null);
  const [editValues, setEditValues] = useState({
    itemcode: '',
    itemname: '',
    quantity: 0,
  });

//Buscando dados iniciais da API
  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/oitm');
      setData(response.data);
      setFilteredData(response.data);
    } catch (error) {
      console.error('TableItem.jsx(ConnectDB) Erro ao buscar banco de dados OITM', error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/oitm/deletar/${id}`);
      setData(data.filter((user) => user.id !== id));
      setFilteredData(filteredData.filter((user) => user.id !== id));
      toast.success("Item deletado com sucesso!");
    } catch (error) {
      console.error('TableItem.jsx(RemoveItem) Erro ao tentar deletar dados', error);
      toast.error("Erro ao deletar item.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  
//Filtra dados conforme oque for digitado
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredData(data);
    } else {
      const filtered = data.filter(
        (item) =>
          item.itemcode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.itemname.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchTerm, data]);

  const startEditing = (user) => {
    setEditUserId(user.id);
    setEditValues({
      itemcode: user.itemcode,
      itemname: user.itemname,
      quantity: parseInt(user.quantity, 10) || 0,
    });
  };
  
//Atualiza valores temporários da edição
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value, 10) || 0 : value,
    }));
  };

  //Salva as alterações na API
  const saveEdit = async (id) => {
    try {
      await axios.put(`http://localhost:5000/oitm/editar/${id}`, editValues);
      setData(data.map((user) => (user.id === id ? { ...user, ...editValues } : user)));
      setFilteredData(filteredData.map((user) => (user.id === id ? { ...user, ...editValues } : user)));
      setEditUserId(null);
      toast.success("Item editado com sucesso!");
    } catch (error) {
      console.error('TableItem.jsx(EditItem) Erro ao editar dados', error);
      toast.error("Erro ao editar item.");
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
              Mostrando <strong>{filteredData.length}</strong> itens filtrados
              {filteredData.length !== data.length && (
                <span> (de <strong>{data.length}</strong> itens no total)</span>
              )}
            </>
          ) : (
            <>Total de itens: <strong>{data.length}</strong></>
          )}
        </div>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ITEMCODE</th>
                <th>ITEMNAME</th>
                <th>QUANTITY</th>
                <th>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((user) => (
                <tr key={user.id}>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type="text"
                        name="itemcode"
                        value={editValues.itemcode}
                        onChange={handleChange}
                        className="border px-2 py-1"
                      />
                    ) : (
                      user.itemcode
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type="text"
                        name="itemname"
                        value={editValues.itemname}
                        onChange={handleChange}
                        className="border px-2 py-1"
                      />
                    ) : (
                      user.itemname
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? (
                      <input
                        type="number"
                        name="quantity"
                        value={editValues.quantity}
                        onChange={handleChange}
                        className="border px-2 py-1"
                        min="0"
                      />
                    ) : (
                      user.quantity
                    )}
                  </td>
                  <td>
                    {editUserId === user.id ? (
                      <button
                        onClick={() => saveEdit(user.id)}
                        className="save-button"
                      >
                        SALVAR
                      </button>
                    ) : (
                      <button
                        onClick={() => startEditing(user)}
                        className="edit-button"
                      >
                        EDITAR
                      </button>
                    )}
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="delete-button"
                    >
                      DELETAR
                    </button>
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

export default TableItem;