import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true,
});

export const signup = async (userData) => {
  try{
    const res = await apiClient.post('/api/signup', userData);
    if(res.status === 201){
      return res;
    }
  }catch(err){
    return { error: err.response?.data?.message || 'Signup failed' };
  }
}

export const login = async (credentials) => {
  try{
    const res = await apiClient.post('/api/login', credentials);
    if(res.status === 200){
      return res;
    }
  }catch(err){
    return { error: err.response?.data?.message || 'Login failed' };
  }
}

export const getRecommendations = async (data) => {
  try{
    const res = await apiClient.post('/api/llm/recommendations', data);
    if(res.status === 200){
      return res;
    }
  }catch(err){
    return { error: err.response?.data?.message || 'Failed to get recommendations' };
  }
}

export const getJobs = async() =>{
  try{
    const res = await apiClient.get('/api/llm/getResponses');
    if(res.status === 200){
      return res;
    }
  }catch(err){
    return { error: err.response?.data?.message || 'Failed to get jobs' };
  }
}