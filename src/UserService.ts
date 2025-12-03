// UserService.ts
import axios from 'axios';

export interface User {
  id: number;
  name: string;
  email: string;
}

// ユーザーリストを取得する関数
export const fetchUsers = async (): Promise<User[]> => {
  const response = await axios.get(
    'https://jsonplaceholder.typicode.com/users'
  );
  return response.data;
};
