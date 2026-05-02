import axios from 'axios';

const API=axios.create({
    baseURL:'http://localhost:8000/api',
});

export const getPatients = () => API.get('/patients');
export const createPatient = (data) => API.post('/patients', data);
export const getAppointments = () => API.get('/appointments');
export const createAppointment = (data) => API.post('/appointments', data);

export default API;