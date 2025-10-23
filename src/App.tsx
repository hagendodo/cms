import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import pages using absolute paths
import LoginPage from '@/pages/auth/login-page';
import HomePage from '@/pages/home/home-page';
import { ProductPage as HomeProductPage } from './pages/home/product-page';
import { ArticlePage as HomeArticlePage } from './pages/home/article-page';
import DashboardPage from '@/pages/dashboard/dashboard-page';

// Import the new ProtectedRoute component
import ProtectedRoute from '@/components/protected-route';
import ProfilePage from './pages/profile/profile-page';
import ProductPage from './pages/admin/products/product-page';
import CreateProductPage from './pages/admin/products/create-product-page';
import EditProductPage from './pages/admin/products/edit-product-page';
import ArticlePage from './pages/admin/articles/article-page';
import CreateArticlePage from './pages/admin/articles/create-article-page';
import EditArticlePage from './pages/admin/articles/edit-article-page';
import BannerPage from './pages/admin/banners/banner-page';
import CreateBannerPage from './pages/admin/banners/create-banner-page';
import EditBannerPage from './pages/admin/banners/edit-banner-page';
import TagPage from './pages/admin/tags/tag-page';
import CreateTagPage from './pages/admin/tags/create-tag-page';
import EditTagPage from './pages/admin/tags/edit-tag-page';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* === Public Routes === */}
        {/* These routes are accessible to everyone */}
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<HomeProductPage />} />
        <Route path="/articles" element={<HomeArticlePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* === Protected Routes === */}
        {/* This wrapper checks for authentication. 
          Any route nested inside will only be rendered if the user is logged in.
          Otherwise, they will be redirected to the 'redirectPath' (defaulting to '/').
        */}
        <Route element={<ProtectedRoute redirectPath="/" />}>
          <Route path="/admin" element={<DashboardPage />} />
          <Route path="/admin/profile" element={<ProfilePage />} />
          <Route path="/admin/products" element={<ProductPage />} />
          <Route path="/admin/products/create" element={<CreateProductPage />} />
          <Route path="/admin/products/edit/:id" element={<EditProductPage />} />
          <Route path="/admin/articles" element={<ArticlePage />} />
          <Route path="/admin/articles/create" element={<CreateArticlePage />} />
          <Route path="/admin/articles/edit/:id" element={<EditArticlePage />} />
          <Route path="/admin/banners" element={<BannerPage />} />
          <Route path="/admin/banners/create" element={<CreateBannerPage />} />
          <Route path="/admin/banners/edit/:id" element={<EditBannerPage />} />
          <Route path="/admin/tags" element={<TagPage />} />
          <Route path="/admin/tags/create" element={<CreateTagPage />} />
          <Route path="/admin/tags/edit/:id" element={<EditTagPage />} />
          {/* You can add more protected routes here, e.g.: */}
          {/* <Route path="/profile" element={<ProfilePage />} /> */}
          {/* <Route path="/settings" element={<SettingsPage />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;