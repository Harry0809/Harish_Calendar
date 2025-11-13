import React from 'react';
import Calendar from './components/calendar';

const App = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <Calendar date={new Date('2022-10-03')} />
    </div>
  );
};

export default App;
