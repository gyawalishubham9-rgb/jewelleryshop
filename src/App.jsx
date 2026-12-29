import {Routes,Route} from 'react-router-dom';import Layout from './components/Layout';import {Empty} from './components/ui';
import Home from './pages/Home';import Shop from './pages/Shop';import Product from './pages/Product';
import {Cart,Wishlist,Checkout} from './pages/Cart';import {About,Contact,Policy} from './pages/Info';
import Admin from './pages/Admin';
export default function App(){return <Layout><Routes>{[['/',<Home/>],['/shop',<Shop/>],['/category/:slug',<Shop/>],['/product/:id',<Product/>],['/wishlist',<Wishlist/>],['/cart',<Cart/>],['/checkout',<Checkout/>],['/about',<About/>],['/contact',<Contact/>],['/policy/:name',<Policy/>],['/admin',<Admin/>],['*',<Empty text="404: page not found"/>]].map(([path,el])=><Route key={path} path={path} element={el}/>)}</Routes></Layout>}
