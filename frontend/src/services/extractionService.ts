import axios from 'axios';
import type{ DBType } from '../types/database';

const API_URL = 'http://localhost:8080/api/extraction'; // تأكد من الـ Path ديالك

export const extractData = async (db: DBType, query: string) => {
    const token = localStorage.getItem('token'); // إيلا كنتي داير Security
    const response = await axios.post(`${API_URL}/extract`, 
        { db, query }, 
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data; // هادي هي الـ List<Map<String, Object>>
};

// export const extractData = async (db: DBConfig, query: string) => {
//     // كنصيفطو الـ Object بـ نفس الـ Structure ديال DbRequestDTO فـ Java
//     const response = await axios.post(API_URL, {
//         db: db, // هادا هو الـ DatabaseConnection object
//         query: query
//     });
//     return response.data;
// };