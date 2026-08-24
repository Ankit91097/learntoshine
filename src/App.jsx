import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router';
import { Provider, useDispatch } from 'react-redux';
import { store } from './redux/store';
import { initAuthSession } from './redux/slices/authSlice';
import AppRoutes from './routes/AppRoutes';

const AuthBootstrapper = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initAuthSession());
  }, [dispatch]);

  return children;
};

const App = () => {
  return (
    <Provider store={store}>
      <AuthBootstrapper>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthBootstrapper>
    </Provider>
  );
};

export default App;