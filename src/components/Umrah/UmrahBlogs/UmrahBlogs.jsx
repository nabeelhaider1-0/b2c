import React from "react";
import { Link } from "react-router-dom";
import "./UmrahBlogs.css";

const UmrahBlogs = () => {
  const blogs = [
    {
      id: 1,
      title: "Nusuk Application Launch (previously Eatmarna)",
      desc: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
      img: "/blog.png", // replace with actual img
      link: "/blog/1", // example route
    },
    {
      id: 2,
      title: "Nusuk Application Launch (previously Eatmarna)",
      desc: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
      img: "/blog.png", // replace with actual img
      link: "/blog/2",
    },
    {
      id: 3,
      title: "Nusuk Application Launch (previously Eatmarna)",
      desc: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
      img: "/blog.png", // replace with actual img
      link: "/blog/3",
    },
    {
      id: 4,
      title: "Nusuk Application Launch (previously Eatmarna)",
      desc: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
      img: "/blog.png", // replace with actual img
      link: "/blog/4",
    },
  ];

  return (
    <>
      <div className="homePageDiscovery homePageDiscoveryDicounts">
        <div className="umrahDealPointsFlexer">
          <div>
            <h5>Travel Updates</h5>
            <p>We will sort everything for you in one click.</p>
          </div>
          <h2>View All Travel Updates</h2>
        </div>
        <div className="umrahBlogCards">
          {blogs.map((blog) => (
            <div className="umrahBlogCard" key={blog.id}>
              <img src={blog.img} alt={blog.title} />
              <div className="umrahBlogCardContent">
                <h4>
                  {blog.title}{" "}
                  <Link to={blog.link}>
                    <i className="fa fa-arrow-up-right-from-square umrahBlogarrowIcon"></i>
                  </Link>
                </h4>
                <p>{blog.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default UmrahBlogs;
