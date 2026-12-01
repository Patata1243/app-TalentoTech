import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer.page";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer.page";
import { CartView } from "./components/Cart/CartView.page";
import { Home } from "./components/Home/Home.page";
import { Sales } from "./components/Sales/Sales.page";
import { Contact } from "./components/Contact/Contact.page";
import { About } from "./components/About/About.page";
import { SignUp } from "./components/SignUp/SignUp";
import { PublicLayout } from "./components/Layouts/PublicLayout";
import { AdminLayout } from "./components/Layouts/AdminLayout";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { Login } from "./components/Login/Login";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { ProductAdminList } from "./components/adminComponents/ProductAdminList";

export function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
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

        
        <Route path="/admin/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={"dashboard"} />} />
          <Route path="dashboard" element={<Dashboard />}></Route>
          <Route path="products" element={<ProductAdminList />} />
          <Route path="products/new" element={<ProductFormContainer />} />
          <Route path="products/edit/:id" element={<ProductFormContainer />} />
          <Route path="products/success/:id" element={<ProductSuccess />} />
        </Route>
      </Routes>
    </>
  );
}
