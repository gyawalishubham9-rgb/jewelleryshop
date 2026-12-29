import ReactDOM from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';import App from './App';import {StoreProvider} from './context/Store';import {loadProducts} from './api';import './index.css';
const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(<p className="p-10 text-center">Loading products…</p>);
loadProducts()
.then(()=>root.render(<BrowserRouter><StoreProvider><App/></StoreProvider></BrowserRouter>))
.catch(()=>root.render(<p className="p-10 text-center">Could not load products. Start the backend, then refresh.</p>));
