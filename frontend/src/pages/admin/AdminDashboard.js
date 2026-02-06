import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>

      <ul>
        <li><Link to="/admin/add-product">Add Product</Link></li>
        <li><Link to="/admin/products">Manage Products</Link></li>
        <li><Link to="/admin/register">Create Admin</Link></li>
      </ul>
    </div>
  );
}