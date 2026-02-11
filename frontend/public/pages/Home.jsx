import React from "react";

function Home() {
  const products = [
    {
      id: 1,
      image: "/images/products/1.jpg",
      title:
        "OPPO F21s Pro 5G (Dawnlight Gold, 8GB RAM, 128GB Storage)",
      price: 245.67,
      rating: 4,
      reviews: 5,
    },
    {
      id: 2,
      image: "/images/products/2.jpg",
      title:
        "WRISTIO HD Smart Watch, 15 days battery, Water Resistant",
      price: 150.32,
      rating: 3.5,
      reviews: 5,
    },
    {
      id: 3,
      image: "/images/products/3.jpg",
      title:
        "Dell Inspiron 3511 Laptop, Intel i3, 8GB, 512GB",
      price: 440.57,
      rating: 4,
      reviews: 5,
    },
    {
      id: 4,
      image: "/images/products/4.jpg",
      title: "PTron Tangent Sports, 60Hrs Playtime",
      price: 15.46,
      rating: 4,
      reviews: 5,
    },
    {
      id: 5,
      image: "/images/products/5.jpg",
      title: "Campus Men's Maxico Running Shoes",
      price: 10.12,
      rating: 4,
      reviews: 5,
    },
  ];

  return (
    <div>
      <h1 id="products_heading">Latest Products</h1>

      <section id="products" className="container mt-5">
        <div className="row">
          {products.map((item) => (
            <div
              key={item.id}
              className="col-sm-12 col-md-6 col-lg-3 my-3"
            >
              <div className="card p-3 rounded">
                <img
                  className="card-img-top mx-auto"
                  src={item.image}
                  alt={item.title}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.title}</h5>

                  <div className="ratings mt-auto">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-o"></i>
                    <i className="fa fa-star-o"></i>
                    <span>({item.reviews} Reviews)</span>
                  </div>

                  <p className="card-text">${item.price}</p>

                  <button className="btn btn-block" id="view_btn">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
