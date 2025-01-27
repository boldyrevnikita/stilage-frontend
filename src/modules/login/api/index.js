import { authApi } from '@/axios';

async function getToken(email, password) {
  return await authApi.post('', { email, password });
}

export { getToken };
