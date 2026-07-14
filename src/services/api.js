import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = {
  getUsers: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch users');
    }
  },

  getUser: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch user details');
    }
  },

  getPosts: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch posts');
    }
  },

  getUserPosts: async (userId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts?userId=${userId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch user posts');
    }
  },

  getAlbums: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/albums`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch albums');
    }
  }
};