import "./App.css";
import { Route, Routes } from "react-router-dom";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer.page";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer.page";
import { CartView } from "./components/Cart/CartView.page";
import { Home } from "./components/Home/Home.page";
import { Sales } from "./components/Sales/Sales.page";
import { Contact } from "./components/Contact/Contact.page";
import { About } from "./components/About/About.page";
import { SignUp } from "./components/SignUp/SignUp";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { PublicLayout } from "./components/Layouts/PublicLayout";
import { AdminLayout } from "./components/Layouts/AdminLayout";

export function App() {
  return (
    <>
      <Routes>
        <Route element={PublicLayout}>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartView />} />
          <Route path="/products" element={<ItemListContainer />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<ItemDetailContainer />} />
          <Route path="/product/:category" element={<ItemListContainer />} />
          <Route path="/register" element={<SignUp />} />
        </Route>
        <Route path="/admin" element={AdminLayout}>
          <Route path="/" element={<ProductFormContainer />} />
          <Route
            path="/admin/products/success/:id"
            element={<ProductSuccess />}
          />
        </Route>
      </Routes>
    </>
  );
}
