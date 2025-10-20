import React from "react";
import { CiShare2 } from "react-icons/ci";
import { FaEye, FaRegBookmark, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    rating,
    total_view,
    details,
    id,
  } = news;

  // Format published date
  const publishedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-xl mb-6 ">
      {/* Author section */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">{publishedDate}</p>
          </div>

        </div>
                  <button className="text-gray-500 hover:text-primary flex gap-1 " >
            <FaRegBookmark />
            <CiShare2 />
          </button>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-56 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p className="text-gray-700 text-sm">
          {details.slice(0, 200)}...
          <Link to={`/news-details/${id}`} className="text-blue-600 cursor-pointer"> Read More</Link>
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center mt-3 text-sm">
          <div className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            <span>{rating.number}</span>
            <span className="badge badge-secondary ml-2">{rating.badge}</span>
          </div>

          <div className="flex items-center gap-1 text-gray-600">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
