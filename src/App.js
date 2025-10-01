import './App.scss';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import '@ant-design/v5-patch-for-react-19';
import AppRoutes from './Pages/AppRoutes';
import { ConfigProvider } from 'antd';
import { useAuthContext } from './Context/Index';
import ScreenLoader from './Components/ScreenLoader/Index';

function App() {
  const {screenLoading} = useAuthContext()
  return (
    <>
      <ConfigProvider theme={{ token: { colorPrimary: '#134'},}}>
        {
          screenLoading ? <ScreenLoader /> :  <AppRoutes />
        }
      </ConfigProvider>
    </>
  );
}

export default App;
