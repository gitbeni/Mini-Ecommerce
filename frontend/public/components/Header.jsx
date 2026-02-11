import React from 'react';

function Header() {
  return (
    <nav className="navbar row">
      <div className="col-12 col-md-3">
        <div className="navbar-brand">
          <img width="150px" src="/images/logo.png" alt="Logo" />
        </div>
      </div>

      <div className="col-12 col-md-6 mt-2 mt-md-0">
        <div className="input-group">
          <input type="text" id="search_field" className="form-control" placeholder="Search Product..." />
          <button id="search_btn" className="btn">
            Search
          </button>
        </div>
      </div>

      <div className="col-12 col-md-3 mt-3 mt-md-0 text-center">
        <a href="/cart" className="ml-4" id="cart">
          Cart
        </a>
        <span className="ml-1" id="cart_count">0</span>
      </div>
    </nav>
  );
}

export default Header;
