import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./BlogDetailsPage.css";
import "../Blogs/BlogsPage.css";

import { blogDetailsData } from "../../Data/Blogdetailsdata";
import { blogPosts } from "../../Data/blogsData";



const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3v12M12 3l-4 4M12 3l4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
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

const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12Zm0 2c-3.3 0-9 1.66-9 5v2h18v-2c0-3.34-5.7-5-9-5Z"
      fill="#1B263B"
    />
  </svg>
);



function RelatedCard({ post }) {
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



export default function BlogDetailsPage() {
  const { id } = useParams();
  const post = blogDetailsData[id];

  const [activeSection, setActiveSection] = useState(post?.toc?.[0]?.id ?? null);
  const headingRefs = useRef({});

  const relatedPosts = useMemo(() => {
    if (!post) return [];

    const others = blogPosts.filter((p) => p.id !== post.id);

    const sameCategory = others.filter(
      (p) => p.category_filter === post.category_filter
    );

    const rest = others.filter(
      (p) => p.category_filter !== post.category_filter
    );

  
    return [...sameCategory, ...rest].slice(0, 3);
  }, [post]);

  useEffect(() => {
    if (!post) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    post.toc.forEach(({ id: headingId }) => {
      const el = headingRefs.current[headingId];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [post]);

  if (!post) {
    return (
      <div className="blog-detail-layout">
        <p>Blog post not found.</p>
      </div>
    );
  }

  const activeIndex = Math.max(
    0,
    post.toc.findIndex((item) => item.id === activeSection)
  );
  const indicatorHeightPct = 100 / post.toc.length;

  const handleTocClick = (e, headingId) => {
    e.preventDefault();
    const el = headingRefs.current[headingId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
    }
  };

  return (
    <>
      <section className="blog-detail-hero">
        <div className="blog-detail-hero__inner">
          <span className="section-tag">{post.category?.toUpperCase()}</span>
          <h1 className="blog-detail-hero__title">{post.title}</h1>
          <p className="blog-detail-hero__desc">{post.description}</p>
        </div>
      </section>

      <div className="blog-detail-layout">
        <aside className="blog-detail-sidebar">
          <div className="blog-detail-toc">
            <div className="blog-detail-toc__title">In this article</div>
            <div className="blog-detail-toc__body">
              <nav className="blog-detail-toc__list">
                {post.toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`blog-detail-toc__item${
                      activeSection === item.id ? " is-active" : ""
                    }`}
                    onClick={(e) => handleTocClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="blog-detail-toc__track">
                <span
                  className="blog-detail-toc__indicator"
                  style={{
                    height: `${indicatorHeightPct}%`,
                    transform: `translateY(${activeIndex * 100}%)`,
                  }}
                />
              </div>
            </div>
          </div>

          <button type="button" className="blog-detail-share" onClick={handleShare}>
            <ShareIcon /> Share this article
          </button>
        </aside>

        <article className="blog-detail-content">
          <img
            className="blog-detail-content__hero-img"
            src={post.image}
            alt={post.title}
          />

          {post.content.map((block, i) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  ref={(el) => (headingRefs.current[block.id] = el)}
                  className="blog-detail-content__heading"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "image") {
              return (
                <img
                  key={i}
                  className="blog-detail-content__img"
                  src={block.src}
                  alt={block.alt}
                />
              );
            }
            return (
              <p key={i} className="blog-detail-content__paragraph">
                {block.text}
              </p>
            );
          })}

          <div className="blog-detail-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="blog-detail-tag">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>

      {relatedPosts.length > 0 && (
        <section className="blog-detail-related">
          <h2 className="blog-detail-related__title">You Might Also Like</h2>
          <div className="blog-detail-related__grid">
            {relatedPosts.map((p) => (
              <RelatedCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}