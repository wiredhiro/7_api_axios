// App.tsx
import React from 'react';
import UserList from './UserList';

const App: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Axios API Fetch Example</h1>
      <UserList />
    </div>
  );
};

export default App;
