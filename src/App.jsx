import { useState } from "react";
import "./App.css";
function Header() {
  return (
    <header className="header">
      <div className="logo">BookFinder</div>

      <input type="checkbox" id="menu-toggle" />
      <label htmlFor="menu-toggle" className="menu-icon">&#9776;</label>

      <nav className="nav">
        <a href="#">Search</a>
        <a href="#">Recommended</a>
        <a href="#">Browse</a>
        <a href="#">Review</a>
        <a href="#">Blog</a>
      </nav>
    </header>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=12`
      );
      const data = await res.json();
      setBooks(data.items || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  const recommendedBooks = [
    { title: "Atomic Habits", author: "James Clear", img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794" },
    { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" },
    { title: "Ikigai", author: "Héctor García", img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d" },
    { title: "Deep Work", author: "Cal Newport", img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93" },
  ];

  const newArrivals = [
    { title: "Project Hail Mary", author: "Andy Weir", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80" },
    { title: "The Midnight Library", author: "Matt Haig", img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=400&q=80" },
    { title: "Klara and the Sun", author: "Kazuo Ishiguro", img: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=400&q=80" },
    { title: "Malibu Rising", author: "Taylor Jenkins Reid", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80" },
    { title: "The Last Thing He Told Me", author: "Laura Dave", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80" },
  ];

  const readerReviews = [
    { name: "Emily R.", rating: 5, comment: "Book Finder helped me discover amazing reads!", img: "https://randomuser.me/api/portraits/women/68.jpg", price: "$15.99", affordability: "Affordable", bookImg: "https://images.unsplash.com/photo-1541963463532-d68292c34b19" },
    { name: "John D.", rating: 4, comment: "Recommended books are really on point.", img: "https://randomuser.me/api/portraits/men/22.jpg", price: "$25.00", affordability: "Moderate", bookImg: "https://images.unsplash.com/photo-1512820790803-83ca734da794" },
    { name: "Sofia M.", rating: 5, comment: "Easy to use and visually appealing.", img: "https://randomuser.me/api/portraits/women/45.jpg", price: "$9.99", affordability: "Cheap", bookImg: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" },
  ];

  const blogArticles = [
    { title: "Top 10 Books for Productivity", desc: "Boost your efficiency with must-read books.", link: "#" },
    { title: "Must-Read Fiction in 2025", desc: "Explore top fiction picks for 2025.", link: "#" },
    { title: "Self-Improvement Classics", desc: "Timeless books to help personal growth.", link: "#" },
  ];

  const categories = [
    { name: "Fiction", icon: "📖" },
    { name: "Self-Help", icon: "💡" },
    { name: "Sci-Fi", icon: "🚀" },
    { name: "Mystery", icon: "🕵️‍♂️" },
    { name: "Biography", icon: "👤" },
    { name: "Romance", icon: "💘" },
  ];

  return (
    <div className="app" style={{ minHeight: "100vh", width: "100vw", fontFamily: "Arial, sans-serif", color: "#111", background: "#f7f7f7" }}>

      {/* Header */}
      <header style={{ width: "100%", padding: "15px 50px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#232f3e", color: "#fff", position: "sticky", top: 0, zIndex: 50, flexWrap: "wrap" }}>
        <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#ff9900" }}>📚 Book Finder</div>
        <nav style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "10px" }}>
          {["Search", "Recommended", "Reviews", "Blog", "Browse"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{ textDecoration: "none", color: "#fff", fontWeight: "500", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.target.style.color = "#ff9900"}
              onMouseLeave={(e) => e.target.style.color = "#fff"}
            >{link}</a>
          ))}
        </nav>
      </header>

      {/* Hero & Search */}
      <section id="search" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 20px", background: "url('https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat", position: "relative", color: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }}></div>
        <h1 style={{ position: "relative", fontSize: "3rem", marginBottom: "25px", zIndex: 1, fontWeight: "bold" }}>Discover Your Next Favorite Book</h1>
        <form onSubmit={searchBooks} style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
          <input type="text" placeholder="Search for books..." value={query} onChange={(e) => setQuery(e.target.value)}
            style={{ padding: "12px 15px", fontSize: "1rem", borderRadius: "4px 0 0 4px", border: "none", width: "300px" }} />
          <button type="submit" style={{ padding: "12px 20px", border: "none", borderRadius: "0 4px 4px 0", background: "#ff9900", color: "#111", fontWeight: "bold", cursor: "pointer" }}>Search</button>
        </form>
      </section>

      {/* Search Results */}
      {loading && <section style={{ padding: "40px 20px", textAlign: "center" }}><h2>Loading books...</h2></section>}
      {!loading && books.length > 0 && (
        <section style={{ padding: "80px 20px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "40px", color: "#232f3e" }}>Search Results</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "25px" }}>
            {books.map((book, idx) => {
              const info = book.volumeInfo;
              return (
                <div key={idx} style={{ background: "#fff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 6px rgba(0,0,0,0.2)", padding: "15px", transition: "transform 0.3s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <img src={info.imageLinks?.thumbnail || "https://via.placeholder.com/128x190?text=No+Image"} alt={info.title} style={{ width: "100%", height: "250px", objectFit: "cover", marginBottom: "10px" }} />
                  <h3 style={{ fontSize: "1rem", marginBottom: "5px", color: "#232f3e" }}>{info.title}</h3>
                  <p style={{ color: "#555", fontSize: "0.85rem", marginBottom: "5px" }}>{info.authors?.join(", ")}</p>
                  <p style={{ color: "#888", fontSize: "0.75rem" }}>{info.publishedDate}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Recommended & New Arrivals */}
      {["Recommended", "New Arrivals"].map((sectionName, i) => {
        const data = sectionName === "Recommended" ? recommendedBooks : newArrivals;
        return (
          <section key={i} id={sectionName.toLowerCase().replace(" ", "-")} style={{ padding: "80px 20px" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "40px", color: "#232f3e", textAlign: "center" }}>{sectionName}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "25px" }}>
              {data.map((book, idx) => (
                <div key={idx} style={{ background: "#fff", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 6px rgba(0,0,0,0.2)", transition: "transform 0.3s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <img src={book.img} alt={book.title} style={{ width: "100%", height: "250px", objectFit: "cover" }} />
                  <div style={{ padding: "10px", textAlign: "center" }}>
                    <h3 style={{ fontSize: "1rem", color: "#232f3e", marginBottom: "5px" }}>{book.title}</h3>
                    <p style={{ color: "#555", fontSize: "0.85rem" }}>{book.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      })}

      {/* Reader Reviews */}
      <section id="reviews" style={{ padding: "80px 20px", background: "#f0f2f5" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "40px", textAlign: "center", color: "#232f3e" }}>Reader Reviews</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "25px" }}>
          {readerReviews.map((review, idx) => (
            <div key={idx} style={{ background: "#fff", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <img src={review.img} alt={review.name} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                <h3 style={{ margin: 0 }}>{review.name}</h3>
              </div>
              <p style={{ color: "#ff9900", marginBottom: "8px" }}>{"⭐".repeat(review.rating)}</p>
              <p style={{ color: "#555", marginBottom: "10px" }}>{review.comment}</p>
              <img src={review.bookImg} alt="Book" style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px", marginBottom: "10px" }} />
              <p style={{ color: "#00a000", marginBottom: "5px" }}>💰 {review.price}</p>
              <p style={{ color: "#ff4444", marginBottom: 0 }}>🏷️ {review.affordability}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Famous Authors */}
<section id="authors" style={{ padding: "80px 20px", textAlign: "center", background: "#f5f5f5" }}>
  <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#111" }}>Famous Authors</h2>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "25px" }}>
    {[
      { name: "J.K. Rowling", img: "https://upload.wikimedia.org/wikipedia/commons/5/5d/J._K._Rowling_2010.jpg", topBook: "Harry Potter" },
      { name: "Stephen King", img: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Stephen_King%2C_Comicon.jpg", topBook: "The Shining" },
      { name: "Mark Twain", img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Mark_Twain_by_AF_Bradley.jpg", topBook: "Adventures of Huckleberry Finn" },
    ].map((author, idx) => (
      <div key={idx} style={{ background: "#fff", borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transition: "transform 0.3s", cursor: "pointer" }}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
        onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
      >
        <img src={author.img} alt={author.name} style={{ width: "100%", height: "280px", objectFit: "cover" }} />
        <div style={{ padding: "15px", textAlign: "center" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "5px", color: "#111" }}>{author.name}</h3>
          <p style={{ color: "#555", fontSize: "0.9rem" }}>Top Book: {author.topBook}</p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Browse Categories */}
      <section id="browse" style={{ padding: "80px 20px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "40px", textAlign: "center", color: "#232f3e" }}>Browse by Category</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
          {categories.map((cat, idx) => (
            <div key={idx} style={{ background: "#fff", padding: "12px 20px", borderRadius: "6px", boxShadow: "0 2px 6px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", transition: "transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <span style={{ fontSize: "1.3rem" }}>{cat.icon}</span>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pre-Footer */}
<section style={{ background: "#1a1a1a", padding: "60px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "30px", color: "#fff" }}>
  <div>
    <h3>About Us</h3>
    <p>We help you discover your next favorite book. Explore reviews, recommendations, and new arrivals.</p>
  </div>
  <div>
    <h3>Contact</h3>
    <p>Email: support@bookfinder.com</p>
    <p>Phone: +91 1234567890</p>
  </div>
  <div>
    <h3>Follow Us</h3>
    <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
      <a href="https://instagram.com" target="_blank">
        <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="Instagram" style={{ width: "30px", height: "30px" }} />
      </a>
      <a href="https://youtube.com" target="_blank">
        <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" style={{ width: "30px", height: "30px" }} />
      </a>
      <a href="https://facebook.com" target="_blank">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" style={{ width: "30px", height: "30px" }} />
      </a>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer style={{ padding: "30px 20px", textAlign: "center", background: "#111", color: "#ccc" }}>
        <p>© 2025 Book Finder. All rights reserved.</p>
        <p>
          <a href="#" style={{ color: "#ff9900", textDecoration: "none", marginRight: "15px" }}>Terms of Service</a>
          <a href="#" style={{ color: "#ff9900", textDecoration: "none", marginRight: "15px" }}>Privacy Policy</a>
          <a href="#" style={{ color: "#ff9900", textDecoration: "none" }}>Sitemap</a>
        </p>
      </footer>

    </div>
  );
}
