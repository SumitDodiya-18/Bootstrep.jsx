function Home() {
  return (
    <>
      {/* Home Section */}
      <div className="container text-center mt-5">
        <h1 className="fw-bold">Welcome to Our Website</h1>
        <p className="text-muted">
          Bootstrap Template integrated with React
        </p>
      </div>

      {/* About Section */}
      <div className="container text-center mt-5">
        <h2 className="fw-bold">About Us</h2>
        <p>
          We create simple and responsive React applications using Bootstrap.
        </p>
      </div>

      {/* Services Section */}
      <div className="container mt-5">
        <h2 className="text-center fw-bold mb-4">Services</h2>
        <div className="row text-center">
          <div className="col-md-4">
            <div className="card p-3">Web Design</div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">React Development</div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">Bootstrap UI</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;