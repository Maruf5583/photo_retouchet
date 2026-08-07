import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./BlogsPage.css";
import { blogFilters, blogPosts } from "../../Data/blogsData";


const POSTS_PER_PAGE = 9;



const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12Zm0 2c-3.3 0-9 1.66-9 5v2h18v-2c0-3.34-5.7-5-9-5Z"
      fill="#1B263B"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M19 12H5M11 18l-6-6 6-6"
      stroke="#1B263B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);



function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="blog-card">
      <div className="blog-card__img-wrap">
        <img className="blog-card__img" src={post.image} alt={post.title} />
      </div>

      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span>BY {post.author}</span>
          <span className="blog-card__meta-divider" />
          <span>{post.date}</span>
        </div>

        <h3 className="blog-card__title">{post.title}</h3>

        <div className="blog-card__footer">
          <div className="blog-card__tag-group">
            <span className="blog-card__category">{post.category}</span>
            <span className="blog-card__meta-divider" />
            <span className="blog-card__read">
              <ProfileIcon />
              {post.readTime}
            </span>
          </div>

          <span className="blog-card__learn-more">
            Learn more <ArrowRightIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}



export default function BlogsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "All") return blogPosts;
    return blogPosts.filter((p) => p.category_filter === activeFilter);
  }, [activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));

  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="blog-hero">
        <div className="blog-hero__inner">
          <span className="section-tag">OUR BLOGS</span>
          <h1 className="blog-hero__title">
            Insights, Tips &amp; Resources For Better Product{" "}
            <span className="text-primary">Photography</span>
          </h1>
          <p className="blog-hero__desc">
            Expert guides, editing techniques, ecommerce tips, and industry
            insights to help you create images that sell.
          </p>
        </div>
      </section>

      <nav className="blog-filters">
        {blogFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`blog-filter-btn${activeFilter === filter ? " is-active" : ""}`}
            onClick={() => handleFilterClick(filter)}
          >
            {filter}
          </button>
        ))}
      </nav>

      <div className="blog-grid">
        {visiblePosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <div className="blog-pagination">
        <button
          type="button"
          className="blog-page-btn"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ArrowLeftIcon /> Preview
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            className={`blog-page-btn${currentPage === page ? " is-active" : ""}`}
            onClick={() => goToPage(page)}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="blog-page-btn"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next <ArrowRightIcon />
        </button>
      </div>
    </>
  );
}